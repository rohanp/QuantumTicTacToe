# Cloudflare Pages (same-device mode)

On current Node.js LTS, run these commands from the repository root:

```sh
npm ci --prefix pages
npm test --prefix pages
npm run build --prefix pages
```

Upload only the contents of `pages/dist/` to the existing `qttt` Cloudflare Pages project. The root and old room links redirect to `/offline`. This build is for two players sharing a device; the legacy Socket.IO server is not included.
