/**
 * Pre-render script: starts the Vite dev server, fetches the rendered HTML,
 * and saves it as dist/client/index.html for static hosting (GitHub Pages).
 * Then rewrites asset references to point to the production build output.
 */
import { createServer } from "vite";
import fs from "fs";
import path from "path";

const base = process.env.GITHUB_PAGES_BASE || "/";

async function prerender() {
  const server = await createServer({
    server: { port: 4199, host: "127.0.0.1" },
    logLevel: "warn",
  });
  await server.listen();

  try {
    const res = await fetch("http://127.0.0.1:4199/");
    let html = await res.text();

    // Find production asset filenames
    const clientDir = path.resolve("dist/client");
    const assetsDir = path.join(clientDir, "assets");
    const assetFiles = fs.readdirSync(assetsDir);
    const prodCss = assetFiles.find((f) => f.endsWith(".css"));
    const prodJsFiles = assetFiles.filter((f) => f.endsWith(".js"));
    // Entry JS is the smaller file (imports the main chunk)
    const entryJs = prodJsFiles.sort(
      (a, b) =>
        fs.statSync(path.join(assetsDir, a)).size -
        fs.statSync(path.join(assetsDir, b)).size
    )[0];

    // Remove dev-only stylesheet links (Vite HMR styles, @tanstack-start dev styles)
    html = html.replace(/<link[^>]*data-tanstack-router-dev-styles[^>]*\/?>/g, "");
    // Replace the dev CSS link with production CSS
    html = html.replace(
      /<link[^>]*rel="stylesheet"[^>]*href="[^"]*styles\.css[^"]*"[^>]*\/?>/,
      `<link rel="stylesheet" href="${base}assets/${prodCss}" />`
    );

    // Add the client entry script before </body>
    html = html.replace(
      "</body>",
      `<script type="module" src="${base}assets/${entryJs}"></script>\n</body>`
    );

    // Rewrite remaining root-relative asset paths for GitHub Pages base
    if (base !== "/") {
      html = html.replace(/(?<=["'(])\/video\//g, `${base}video/`);
      html = html.replace(/(?<=["'(])\/placeholder\./g, `${base}placeholder.`);
    }

    fs.writeFileSync(path.join(clientDir, "index.html"), html);
    fs.writeFileSync(path.join(clientDir, "404.html"), html);
    console.log("Generated index.html and 404.html via pre-render");
  } finally {
    await server.close();
  }
}

prerender().catch((e) => {
  console.error("Pre-render failed:", e);
  process.exit(1);
});
