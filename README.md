# AI Exam Coach — Web App (static)

This folder contains a static React UMD + Babel app that can be served directly from the `web-app` folder.

Local preview

Install nothing globally — `npx` will run temp tools.

```bash
# Serve with `serve` (single-page fallback)
cd "web-app"
npm install # optional, only if you want package-lock
npm start

# Or use http-server on port 5000
npm run preview
```

Deploy options

- Vercel (recommended for one-click):
  - Install: `npm i -g vercel` or use `npx vercel`
  - From repository root: `npx vercel --prod`

- Netlify CLI:
  - Install: `npm i -g netlify-cli` or use `npx netlify`
  - `npx netlify deploy --prod --dir=.`

- GitHub Pages (manual):
  1. Create a GitHub repository and push this project.
  2. In the repository Settings → Pages, select the branch (`main`) and folder `/root`.
  3. Save — GitHub will publish the site and show the URL.

Notes

- The app uses UMD React + Babel inline compilation; this is fine for demos but not optimized for production. If you want a production build (bundled/minified), I can add a build step using Vite or create-react-app.
