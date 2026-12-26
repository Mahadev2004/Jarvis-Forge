# JARVIS · Forge

[Forge live](https://jarvis-forge.clymber-lab.workers.dev) — Plot curves, explore a cantilever, train a small neural network and sketch ideas.

Launch with “Jarvis, open Forge” or visit directly. Educational models use simplified assumptions and illustrative scales. The notebook saves browser-local snapshots. Export JSON before clearing browser data. Separate domains do not share storage. Import exports explicitly in Nexus.
No accounts, API keys, camera permissions or desktop installation required.

## Development
Edit template.html for the interface and model.js for the interactive tools. Run `node build.mjs` with Node 22+, then `node --check worker.mjs`. Use `npx wrangler dev` for a preview and `npx wrangler deploy` from the intended Cloudflare account to publish. The Worker serves a self-contained page. Computation runs in the browser.
