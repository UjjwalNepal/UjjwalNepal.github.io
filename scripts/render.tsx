import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import { Helmet } from "react-helmet";
import Index from "../src/pages/Index";
import Resume from "../src/pages/Resume";
import { projects } from "../src/data/portfolio";
import { samples } from "../src/lib/samples";

export const routes = [
  "/", "/about/", "/consulting/", "/contact/", "/resume/", "/work/", "/samples/",
  ...projects.map(p => "/work/" + p.id + "/"),
  ...samples.map(s => "/samples/" + s.id + "/"),
];

// Give each shared URL readable first HTML and its own social preview.
export function render(path: string) {
  const html = renderToString(<StaticRouter location={path}>
    {path === "/resume/" ? <Resume /> : <Index />}
  </StaticRouter>);
  const { title, meta, link } = Helmet.renderStatic();
  return { html, head: [title, meta, link].map(part => part.toString()).join("\n    ") };
}
