/**
 * Post-build script: generates dist/client/index.html for static hosting (GitHub Pages).
 * TanStack Start produces SSR output with no index.html in dist/client/.
 * This script creates a minimal HTML shell that loads the client-side JS/CSS.
 */
import fs from "fs";
import path from "path";

const clientDir = path.resolve("dist/client");
const assetsDir = path.join(clientDir, "assets");

const files = fs.readdirSync(assetsDir);
const cssFile = files.find((f) => f.endsWith(".css"));
const jsFiles = files.filter((f) => f.endsWith(".js"));
// The entry chunk imports the main chunk; find the smaller one (entry)
const entryJs = jsFiles.sort(
  (a, b) =>
    fs.statSync(path.join(assetsDir, a)).size -
    fs.statSync(path.join(assetsDir, b)).size
)[0];

const base = process.env.GITHUB_PAGES_BASE || "/";

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Still Life Retreat</title>
  <meta name="description" content="92 acres of private woodland, meadow, and lake in Durham, Ontario" />
  <meta property="og:title" content="Still Life Retreat" />
  <meta property="og:description" content="92 acres of private woodland, meadow, and lake in Durham, Ontario" />
  <meta property="og:type" content="website" />
  <link rel="stylesheet" href="${base}assets/${cssFile}" />
</head>
<body>
  <div id="root"></div>
  <script type="module" src="${base}assets/${entryJs}"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(clientDir, "index.html"), html);
// GitHub Pages SPA fallback: copy index.html to 404.html
fs.writeFileSync(path.join(clientDir, "404.html"), html);
console.log(`Generated index.html and 404.html in dist/client/`);
