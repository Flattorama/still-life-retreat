/**
 * Pre-render script: starts the Vite dev server, fetches the rendered HTML,
 * and saves it as dist/client/index.html for static hosting (GitHub Pages).
 */
import { createServer } from "vite";
import fs from "fs";
import path from "path";

const base = process.env.GITHUB_PAGES_BASE || "/";

async function prerender() {
  // Start vite dev server programmatically
  const server = await createServer({
    server: { port: 4199, host: "127.0.0.1" },
    logLevel: "warn",
  });
  await server.listen();

  try {
    // Fetch the rendered page
    const res = await fetch("http://127.0.0.1:4199/");
    let html = await res.text();

    // Rewrite asset paths to use the GitHub Pages base path
    if (base !== "/") {
      // Replace /assets/ references with base-prefixed paths
      html = html.replace(/(?<=["'(])\/assets\//g, `${base}assets/`);
      // Replace other root-relative paths (like /video/)
      html = html.replace(/(?<=["'(])\/video\//g, `${base}video/`);
      html = html.replace(/(?<=["'(])\/placeholder\./g, `${base}placeholder.`);
    }

    const clientDir = path.resolve("dist/client");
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
