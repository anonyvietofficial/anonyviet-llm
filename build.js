#!/usr/bin/env node
/* Prerender AnonyViet LLM into static HTML (one real URL per page) so Googlebot sees full content.
   Usage: node build.js            -> writes dist/php/llm/...
   Then upload dist/php/llm/* to public_html/php/llm/ on the server. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const BASE = "/php/llm/";
const SITE = "https://anonyviet.com";
const SRC = __dirname;
const OUT = path.join(SRC, "dist", "php", "llm");
const VER = new Date().toISOString().replace(/\D/g, "").slice(0, 12);

const template = fs.readFileSync(path.join(SRC, "template.html"), "utf8");
const dataJs = fs.readFileSync(path.join(SRC, "data.js"), "utf8");
const appJs = fs.readFileSync(path.join(SRC, "app.js"), "utf8");

/* Minimal DOM stub: app.js only needs innerHTML strings, the rest are no-ops. */
function makeEnv(pathname) {
  const els = {};
  const el = () => ({
    innerHTML: "", textContent: "", hidden: true, value: "", style: {},
    classList: { add() {}, remove() {}, toggle() {} },
    setAttribute() {}, getAttribute() { return null; }, addEventListener() {},
    querySelectorAll() { return []; }, focus() {}, scrollIntoView() {}
  });
  const document = {
    documentElement: Object.assign(el(), { getAttribute: (k) => (k === "data-base" ? BASE : null) }),
    getElementById: (id) => (els[id] = els[id] || el()),
    querySelector: () => null, querySelectorAll: () => [], addEventListener() {},
    createElement: el, body: el(), title: ""
  };
  const ctx = {
    document, navigator: {}, console,
    location: { pathname, hash: "", href: SITE + pathname },
    history: { pushState() {}, replaceState() {} },
    localStorage: { getItem: () => null, setItem() {} },
    setInterval: () => 0, clearInterval() {}, setTimeout: () => 0,
    addEventListener() {}, scrollTo() {}
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(dataJs, ctx, { filename: "data.js" });
  vm.runInContext(appJs, ctx, { filename: "app.js" });
  return { ctx, els };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function jsonld(route, meta, ctx) {
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "AnonyViet", item: SITE + "/" },
    { "@type": "ListItem", position: 2, name: "AnonyViet LLM", item: SITE + BASE }
  ];
  const names = { agents: "Agent", freellm: "LLM miễn phí", uncensored: "Không kiểm duyệt", faq: "Hỏi đáp" };
  if (names[route.page]) crumbs.push({ "@type": "ListItem", position: 3, name: names[route.page], item: meta.u });
  const graph = [{
    "@type": route.page === "faq" ? "FAQPage" : "CollectionPage",
    "@id": meta.u + "#webpage", url: meta.u, name: meta.t, description: meta.d, inLanguage: "vi",
    isPartOf: { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: "AnonyViet" },
    publisher: { "@type": "Organization", "@id": SITE + "/#organization", name: "AnonyViet" }
  }, { "@type": "BreadcrumbList", itemListElement: crumbs }];
  if (route.page === "faq") {
    const D = ctx.window.LLM_AGENTS || {};
    const q = [];
    // read the rendered FAQ back out of the prerendered HTML (single source of truth)
    const html = ctx.document.getElementById("app").innerHTML;
    const re = /<button data-faq="\d+"><span>([\s\S]*?)<\/span><span>\+<\/span><\/button><div class="faqbody">([\s\S]*?)<\/div>/g;
    let m;
    const un = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
    while ((m = re.exec(html))) q.push({ "@type": "Question", name: un(m[1]), acceptedAnswer: { "@type": "Answer", text: un(m[2]) } });
    graph[0].mainEntity = q;
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function renderPage(urlPath, outFile, overrides = {}) {
  const { ctx, els } = makeEnv(urlPath);
  const route = (() => {
    const p = urlPath.slice(BASE.length).replace(/\/+$/, "").split("/");
    return { page: p[0] || "jailbreaks", slug: p[1] || null };
  })();
  const meta = Object.assign(ctx.window.LLM_META(urlPath), overrides);
  const html = template
    .replace(/{{TITLE}}/g, esc(meta.t))
    .replace(/{{DESC}}/g, esc(meta.d))
    .replace(/{{CANON}}/g, esc(meta.u))
    .replace(/{{ROBOTS}}/g, esc(meta.robots))
    .replace(/{{VER}}/g, VER)
    .replace("{{JSONLD}}", () => jsonld(route, meta, ctx))
    .replace("{{NAV}}", () => els.mainnav ? els.mainnav.innerHTML : "")
    .replace("{{APP}}", () => els.app ? els.app.innerHTML : "");
  const file = path.join(OUT, outFile);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  return { urlPath, robots: meta.robots, bytes: html.length };
}

fs.rmSync(path.join(SRC, "dist"), { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const results = [];
results.push(renderPage(BASE, "index.html"));
for (const p of ["agents", "freellm", "uncensored", "faq"]) results.push(renderPage(BASE + p + "/", p + "/index.html"));
// /jailbreaks/ itself duplicates the home page: canonical to home, not indexed
results.push(renderPage(BASE + "jailbreaks/", "jailbreaks/index.html", { u: SITE + BASE, robots: "noindex,follow" }));
const { ctx } = makeEnv(BASE);
for (const p of ctx.window.LLM_DATA.jailbreaks) results.push(renderPage(BASE + "jailbreaks/" + p.slug + "/", "jailbreaks/" + p.slug + "/index.html"));

for (const f of ["app.js", "data.js", "styles.css"]) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
fs.cpSync(path.join(SRC, "art"), path.join(OUT, "art"), { recursive: true });

// sitemap of the indexable pages
const lastmod = new Date().toISOString().slice(0, 10);
const indexable = results.filter((r) => r.robots.startsWith("index"));
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  indexable.map((r) => `  <url><loc>${SITE}${r.urlPath}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n") + "\n</urlset>\n");

console.log("version", VER, "pages", results.length, "indexable", indexable.length);
indexable.forEach((r) => console.log("  index", r.urlPath, r.bytes + "B"));
