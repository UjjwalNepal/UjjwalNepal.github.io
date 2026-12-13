import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { build } from "vite";

const output = new URL("../dist/", import.meta.url);
const entry = new URL("index.html", output);
const template = await readFile(entry, "utf8");
await build({
  build: { ssr: "scripts/render.tsx", outDir: "node_modules/.cache/portfolio-render", emptyOutDir: true },
  ssr: { noExternal: ["react-helmet"] },
});
const { render, routes } = await import("../node_modules/.cache/portfolio-render/render.js");

await mkdir(new URL("admin/", output), { recursive: true });
await copyFile(entry, new URL("admin/index.html", output));
await copyFile(entry, new URL("404.html", output));
await writeFile(new URL(".nojekyll", output), "");

for (const path of routes) {
  const directory = new URL("." + path, output);
  const { html, head } = render(path);
  if (!html.includes("<h1") || !head.includes("https://ujjwalnepal.me" + path + '"')) {
    throw new Error("Missing page content or canonical URL for " + path);
  }
  const page = template.replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
  await mkdir(directory, { recursive: true });
  await writeFile(new URL("index.html", directory), page);
}

const urls = routes.map(path => "<url><loc>https://ujjwalnepal.me" + path + "</loc></url>").join("\n");
await writeFile(new URL("sitemap.xml", output),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n');
