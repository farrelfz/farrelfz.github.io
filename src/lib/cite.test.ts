import assert from "node:assert/strict";
import { test } from "node:test";
import { formatCitation } from "./cite.ts";

test("artikel jurnal memakai volume, nomor, halaman, dan DOI", () => {
  const c = formatCitation({
    id: "x", title: "Judul", authors: ["Muhamad Farrel Dava Fauzan", "Nur Siffa"], year: 2025, type: "Artikel",
    doi: "10.58797/cser.030203", article: { container: "Jurnal X", volume: "3", issue: "2", pages: "73-88" },
  });
  assert.equal(c.apa, "Fauzan, M. F. D., & Siffa, N. (2025). Judul. Jurnal X, 3(2), 73–88. https://doi.org/10.58797/cser.030203");
  assert.match(c.bibtex, /^@article\{fauzan2025,/);
  assert.match(c.bibtex, /pages {5}= \{73--88\}/);
});

test("prosiding tanpa nomor dan perangkat lunak tetap valid", () => {
  const base = { id: "x", title: "Judul", authors: ["Muhamad Farrel Dava Fauzan"], year: 2024, type: "T", url: "https://contoh.id" };
  const p = formatCitation({ ...base, article: { container: "Prosiding", volume: "4", pages: "713-720", proceedings: true } });
  assert.match(p.bibtex, /^@inproceedings/);
  assert.doesNotMatch(p.bibtex, /number/);
  assert.match(formatCitation(base).bibtex, /\\url\{https:\/\/contoh\.id\}/);
});
