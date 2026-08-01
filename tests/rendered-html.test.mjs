import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the MEDO food experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>MEDO food — No quiet bites<\/title>/i);
  assert.match(html, /MEDO/);
  assert.match(html, /THE LOUD MENU/);
  assert.match(html, /Dirty Double/);
  assert.match(html, /Prishtinë/);
  assert.match(html, /Portfolio concept · demo details/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Building your site/i);
});

test("ships MEDO-specific source and assets without starter residue", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /from "motion\/react"/);
  assert.match(page, /language-switch/);
  assert.match(page, /prefers-reduced-motion|useReducedMotion/);
  assert.match(page, /document\.documentElement\.lang = language/);
  assert.match(page, /aria-modal="true"/);
  assert.match(page, /aria-controls="mobile-navigation"/);
  assert.match(page, /window\.innerWidth > 1180/);
  assert.match(layout, /export const metadata/);
  assert.doesNotMatch(layout, /next\/headers/);
  assert.match(layout, /\/og\.png/);
  assert.match(packageJson, /"motion"/);
  assert.match(packageJson, /"lucide-react"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await Promise.all([
    access(new URL("../public/og.png", import.meta.url)),
    access(new URL("../public/favicon.png", import.meta.url)),
    access(new URL("../public/images/medo-hero-burger.webp", import.meta.url)),
    access(new URL("../public/images/medo-firebird.webp", import.meta.url)),
    access(new URL("../public/images/medo-loaded-fries.webp", import.meta.url)),
    access(new URL("../public/images/medo-halloumi-wrap.webp", import.meta.url)),
    access(new URL("../public/images/medo-hero-burger-960.webp", import.meta.url)),
    access(new URL("../public/images/medo-firebird-600.webp", import.meta.url)),
    access(new URL("../public/images/medo-loaded-fries-600.webp", import.meta.url)),
    access(new URL("../public/images/medo-halloumi-wrap-600.webp", import.meta.url)),
  ]);

  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});

test("exports a branded 404 page", async () => {
  const html = await readFile(new URL("../dist/client/404.html", import.meta.url), "utf8");

  assert.match(html, /This page/i);
  assert.match(html, /got eaten/i);
  assert.match(html, /Back to MEDO/i);
  assert.match(html, /not-found-page/);
});
