# Feedback worker

Receives the form on <https://openrage.dev/feedback/> and files each message as an issue in a **private**
repository. It stores nothing itself. Before writing it asks GitHub whether the repository is private, and
refuses if it is not.

## Set up once

1. **Repository:** create the private repository `openRAGE-org/feedback` (another name: change `FEEDBACK_REPO` in
   `wrangler.toml`).
2. **GitHub token:** a [fine-grained token](https://github.com/settings/personal-access-tokens/new) with access to
   only this repository and the one permission *Issues: Read and write*. It expires; note the date.
3. **Turnstile:** in the Cloudflare dashboard add a widget for the host name `openrage.dev`, mode *Managed*.
4. **Worker:** in this folder

   ```sh
   npx wrangler login
   npx wrangler deploy
   npx wrangler secret put GITHUB_TOKEN
   npx wrangler secret put TURNSTILE_SECRET
   ```

   Secrets are typed in at the prompt. They never belong in a file of this repository.
5. **Open the form:** put the widget's *site key* (it is public) into `feedback_sitekey` in `../config.toml`.

`openrage.dev` has to be proxied by Cloudflare (orange cloud), or the route `/api/feedback` never reaches the worker.

## Test

```sh
node --test
```
