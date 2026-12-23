import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import worker, { issueOf, readFields } from "../src/index.js";

const SITE = "https://openrage.dev";
const good = { kind: "bug", message: "The viewer stays black.", token: "t" };
let calls, human, isPrivate, issueStatus, allowed;
const realFetch = globalThis.fetch;
const realError = console.error;
let logged;

beforeEach(() => {
  calls = [];
  logged = [];
  human = isPrivate = allowed = true;
  issueStatus = 201;
  console.error = (...a) => logged.push(a.join(" "));
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("siteverify")) return Response.json({ success: human });
    if (init.method === "POST") return Response.json({}, { status: issueStatus });
    return Response.json({ private: isPrivate });
  };
});
afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
});

const env = () => ({
  SITE,
  FEEDBACK_REPO: "o/r",
  GITHUB_TOKEN: "test-token",
  TURNSTILE_SECRET: "test-secret",
  LIMIT: { limit: async () => ({ success: allowed }) },
});
const send = (body, { origin = SITE, method = "POST", e = env() } = {}) =>
  worker.fetch(
    new Request(`${SITE}/api/feedback`, {
      method,
      headers: origin ? { origin } : {},
      body: method === "POST" ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined,
    }),
    e,
  );
const issues = () => calls.filter((c) => c.url.endsWith("/issues"));

test("a message becomes an issue in the repository", async () => {
  const r = await send({ ...good, game: "GTA IV", version: "0.9.0", system: "Windows", contact: "a@example.org" });
  assert.equal(r.status, 200);
  assert.equal(issues().length, 1);
  assert.equal(issues()[0].url, "https://api.github.com/repos/o/r/issues");
  const issue = JSON.parse(issues()[0].init.body);
  assert.equal(issue.title, "[Bug] The viewer stays black.");
  for (const part of ["Game: GTA IV", "version: 0.9.0", "System: Windows", "Contact: a@example.org"]) assert.ok(issue.body.includes(part), part);
});

test("requests that are not the form are refused before anything is asked", async () => {
  assert.equal((await send(good, { origin: "https://example.org" })).status, 403);
  assert.equal((await send(good, { origin: null })).status, 403);
  assert.equal((await send(null, { method: "GET" })).status, 405);
  assert.equal((await send("{")).status, 400);
  assert.equal((await send("null")).status, 400);
  assert.equal((await send("x".repeat(40_000))).status, 413);
  assert.equal(calls.length, 0);
});

test("without a passed check, or too often, nothing is filed", async () => {
  assert.equal((await send({ ...good, token: "" })).status, 400);
  human = false;
  assert.equal((await send(good)).status, 403);
  allowed = false;
  assert.equal((await send(good)).status, 429);
  assert.equal(issues().length, 0);
});

test("a filled hidden field is dropped quietly", async () => {
  assert.equal((await send({ ...good, website: "x" })).status, 200);
  assert.equal(calls.length, 0);
});

test("nothing goes into a public repository", async () => {
  isPrivate = false;
  assert.equal((await send(good)).status, 502);
  assert.equal(issues().length, 0);
});

test("a failure is reported without the message, the address or a secret", async () => {
  issueStatus = 500;
  const r = await send({ ...good, contact: "a@example.org" });
  assert.equal(r.status, 502);
  const seen = logged.join() + (await r.text());
  for (const secret of ["test-token", "test-secret", "a@example.org", "viewer"]) assert.ok(!seen.includes(secret), secret);
  assert.equal((await send(good, { e: { ...env(), GITHUB_TOKEN: undefined } })).status, 502);
});

test("fields are checked and cleaned", () => {
  assert.throws(() => readFields({ ...good, kind: "toString" }));
  assert.throws(() => readFields({ ...good, message: " short " }));
  assert.throws(() => readFields({ ...good, message: "x".repeat(5001) }));
  const f = readFields({ ...good, game: "Other", system: 5, version: "0.9\n@someone", contact: "c".repeat(300) });
  assert.deepEqual([f.game, f.system, f.version, f.contact.length], ["", "", "0.9 @someone", 200]);
});

test("text cannot leave its code block", () => {
  const { body } = issueOf(readFields({ ...good, message: "Look:\n````\n@someone ![x](https://example.org/x.png)\n````" }));
  assert.equal(body.split("\n").filter((l) => l.startsWith("`````")).length, 2);
});
