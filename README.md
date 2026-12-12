# Cupid Doggie Spa

Website for Cupid Doggie Spa, a dog grooming business in La Habra, CA.

Built with [React](https://react.dev) and [Vite](https://vite.dev).

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # once, after cloning
npm run dev      # start a local preview at http://localhost:5173
```

## Other commands

| Command           | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm test`        | Run the tests (watches for changes)              |
| `npm run build`   | Build the production site into `dist/`           |
| `npm run preview` | Serve the built `dist/` folder locally           |

## Project layout

```
index.html        Page shell (title, fonts, favicon)
public/           Files served as-is (images, favicon)
src/App.jsx       Site content and navigation
src/App.css       Site styles
```

## Deploying

The site deploys to Netlify. `netlify.toml` tells Netlify to run
`npm run build` and publish the `dist/` folder. Every push to the default
branch redeploys the live site, and every pull request gets a preview link.

## Workflow

1. Create a branch for each change: `git checkout -b add-services-page`
2. Commit and push the branch, then open a pull request on GitHub.
3. Check the Netlify preview link on the pull request.
4. Merge when it looks good. The live site updates automatically.
