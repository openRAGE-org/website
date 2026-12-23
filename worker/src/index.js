// Takes the feedback form of openrage.dev/feedback/ and files it as an issue in a private repository.
// Nothing is stored here and nothing about the sender is logged.

const MAX_BODY = 32 * 1024;
const KINDS = { bug: "Bug", idea: "Idea", other: "Other" };
const GAMES = ["GTA V Legacy", "GTA V Enhanced", "GTA VI", "Red Dead Redemption 2", "GTA IV", "Not game-specific"];
const SYSTEMS = ["Linux", "Linux (Steam Deck)", "Windows", "macOS"];

class Refused extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const reply = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

/** The body as text, refused as soon as it is longer than the form can make it. */
async function readBody(request) {
  if (!request.body) throw new Refused(400, "The form was empty.");
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body) {
    size += chunk.byteLength;
    if (size > MAX_BODY) throw new Refused(413, "The message is too long.");
    chunks.push(chunk);
  }
  return new TextDecoder().decode(await new Blob(chunks).arrayBuffer());
}

/** One line of text without control characters. */
function line(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/[\p{Cc}\p{Cf}\u2028\u2029]+/gu, " ").trim().slice(0, max);
}

/** The fields of the form, checked. */
export function readFields(data) {
  if (data === null || typeof data !== "object" || Array.isArray(data)) throw new Refused(400, "The form could not be read.");
  if (!Object.hasOwn(KINDS, data.kind)) throw new Refused(400, "Please choose what your message is about.");
  const message = typeof data.message === "string" ? data.message.replace(/\r\n?/g, "\n").replaceAll("\0", "").trim() : "";
  if (message.length < 10) throw new Refused(400, "Please describe it in a sentence or two.");
  if (message.length > 5000) throw new Refused(400, "The message is longer than 5,000 characters.");
  return {
    kind: data.kind,
    message,
    game: GAMES.includes(data.game) ? data.game : "",
    system: SYSTEMS.includes(data.system) ? data.system : "",
    version: line(data.version, 40),
    contact: line(data.contact, 200),
  };
}

/** Text as a code block, so that it cannot mention people, link issues or load pictures. */
function block(text) {
  const longest = Math.max(2, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const fence = "`".repeat(longest + 1);
  return `${fence}text\n${text}\n${fence}`;
}

/** The issue for a message. */
export function issueOf(fields) {
  const first = line(fields.message.split("\n")[0], 80);
  const facts = [
    ["Game", fields.game],
    ["OpenRAGE version", fields.version],
    ["System", fields.system],
    ["Contact", fields.contact],
  ].filter(([, value]) => value);
  const body = ["Sent with the form on openrage.dev.", block(fields.message)];
  if (facts.length) body.push(block(facts.map(([name, value]) => `${name}: ${value}`).join("\n")));
  return { title: `[${KINDS[fields.kind]}] ${first}`, body: body.join("\n\n") };
}

async function checkHuman(token, env) {
  if (typeof token !== "string" || !token || token.length > 2048) throw new Refused(400, "Please wait for the check above the button, then send it again.");
  const answer = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token }),
  });
  if (!answer.ok) throw new Error(`Turnstile answered ${answer.status}`);
  if ((await answer.json()).success !== true) throw new Refused(403, "The check has expired. Please try again.");
}

async function github(env, path, init = {}) {
  const answer = await fetch(`https://api.github.com/repos/${env.FEEDBACK_REPO}${path}`, {
    ...init,
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "user-agent": "openrage-feedback",
      "x-github-api-version": "2022-11-28",
    },
  });
  if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
  return answer.json();
}

async function receive(request, env) {
  if (request.method !== "POST") throw new Refused(405, "Only the form can be sent here.");
  if (request.headers.get("origin") !== env.SITE) throw new Refused(403, "Please use the form on openrage.dev.");
  if (!env.TURNSTILE_SECRET || !env.GITHUB_TOKEN || !env.FEEDBACK_REPO) throw new Error("not set up");

  // The address is only the key of a counter that Cloudflare forgets after a minute.
  const { success } = await env.LIMIT.limit({ key: request.headers.get("cf-connecting-ip") ?? "unknown" });
  if (!success) throw new Refused(429, "That was a lot at once. Please wait a minute.");

  let data;
  try {
    data = JSON.parse(await readBody(request));
  } catch (e) {
    throw e instanceof Refused ? e : new Refused(400, "The form could not be read.");
  }
  // A field people do not see: only programs fill it in. They are told it worked.
  if (data?.website) return;
  const fields = readFields(data);
  await checkHuman(data.token, env);

  // Messages can hold an address, so they never go into a public repository.
  if ((await github(env, "")).private !== true) throw new Error("the feedback repository is not private");
  await github(env, "/issues", { method: "POST", body: JSON.stringify(issueOf(fields)) });
}

export default {
  async fetch(request, env) {
    try {
      await receive(request, env);
      return reply(200, { ok: true });
    } catch (e) {
      if (e instanceof Refused) return reply(e.status, { ok: false, message: e.message });
      console.error("feedback failed:", e.message);
      return reply(502, { ok: false, message: "The message could not be delivered. Please try again later." });
    }
  },
};
