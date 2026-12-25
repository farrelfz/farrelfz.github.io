import assert from "node:assert/strict";
import { test } from "node:test";
import { canonical, headTags, metaFor, routes, sitemap } from "../data/seo.ts";

test("metaFor mencocokkan rute dengan atau tanpa garis miring akhir", () => {
  assert.equal(metaFor("/").path, "/");
  assert.equal(metaFor("/projects/").path, "/projects");
  assert.equal(metaFor("/projects").title, metaFor("/projects/").title);
});

test("metaFor mengembalikan halaman 404 tanpa canonical", () => {
  const html = headTags(metaFor("/tidak-ada"));
  assert.match(html, /<meta name="robots" content="noindex" \/>/);
  assert.doesNotMatch(html, /rel="canonical"/);
});

test("headTags meng-escape &, kutip, dan kurung sudut", () => {
  const html = headTags({ path: "/x", title: 'A & B "C" <D>', description: "E & F" });
  assert.match(html, /<title>A &amp; B &quot;C&quot; &lt;D&gt;<\/title>/);
  assert.match(html, /content="E &amp; F"/);
  assert.ok(html.includes(`<link rel="canonical" href="${canonical("/x")}" />`));
  assert.doesNotMatch(html, /<D>/);
});

test("sitemap memuat setiap rute tepat sekali", () => {
  const xml = sitemap();
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.equal(xml.split("<url>").length - 1, routes.length);
  for (const route of routes) assert.ok(xml.includes(`<loc>${canonical(route.path)}</loc>`), route.path);
});
