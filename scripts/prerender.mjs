/**
 * Build-time prerender: renders each route to static HTML so crawlers and link previews
 * see real content instead of an empty <div id="root">. main.jsx then hydrates it.
 * Runs after `vite build` (client) and `vite build --ssr` (dist-ssr/entry-server.js).
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const ssrDir = resolve(root, "dist-ssr");

const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
const template = await readFile(resolve(dist, "index.html"), "utf8");

const routes = [
  { url: "/", file: "index.html" },
  {
    url: "/archive",
    file: "archive/index.html",
    // Empty placeholder page: keep it out of search results.
    head: (html) =>
      html
        .replace("<!--robots-->", '<meta name="robots" content="noindex, follow" />')
        .replace(/<title>.*?<\/title>/, "<title>Archive | ShiroNeko_99</title>")
        .replace('href="https://shironeko99.com/"', 'href="https://shironeko99.com/archive"'),
  },
];

for (const route of routes) {
  if (!template.includes("<!--app-html-->")) throw new Error("index.html is missing <!--app-html-->");
  let html = template.replace("<!--app-html-->", render(route.url));
  html = (route.head ?? ((h) => h))(html).replace("<!--robots-->", "");
  const out = resolve(dist, route.file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
  console.log(`prerendered ${route.url} -> dist/${route.file}`);
}

await rm(ssrDir, { recursive: true, force: true });
