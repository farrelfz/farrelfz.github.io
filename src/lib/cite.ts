export interface CitationItem {
  id: string;
  title: string;
  authors: string[];
  year: number | string;
  type: string;
  publisher?: string;
  url?: string;
  doi?: string;
  /** Diisi untuk artikel terbit; kosong untuk perangkat lunak. */
  article?: { container: string; volume: string; issue?: string; pages: string; proceedings?: boolean };
}

function splitName(name: string) {
  const parts = name.trim().split(/\s+/);
  const last = parts.pop() ?? "";
  return { last, initials: parts.map((p) => `${p[0]}.`).join(" ") };
}

function joinNames(names: string[], and: string) {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")}, ${and} ${names[names.length - 1]}`;
}

export function formatCitation(c: CitationItem) {
  const link = c.doi ? `https://doi.org/${c.doi}` : c.url || "https://github.com/farrelfz";
  const names = c.authors.map(splitName);
  const apaAuthors = joinNames(names.map((n) => [n.last, n.initials].filter(Boolean).join(", ")), "&");
  const ieeeAuthors = joinNames(names.map((n) => [n.initials, n.last].filter(Boolean).join(" ")), "and");
  const key = `${names[0]?.last.toLowerCase() || "fauzan"}${c.year}`;
  const publisher = c.publisher || "Universitas Negeri Jakarta";
  const a = c.article;

  if (!a) {
    return {
      apa: `${apaAuthors} (${c.year}). ${c.title}. ${publisher}. ${link}`,
      ieee: `${ieeeAuthors}, "${c.title}," ${publisher}, ${c.year}. [Online]. Available: ${link}`,
      bibtex: `@misc{${key},
  author       = {${c.authors.join(" and ")}},
  title        = {${c.title}},
  year         = {${c.year}},
  howpublished = {\\url{${link}}},
  note         = {${publisher}}
}`,
    };
  }

  const pages = a.pages.replace("-", "–");
  const issue = a.issue ? `(${a.issue})` : "";
  const fields = [
    `author    = {${c.authors.join(" and ")}}`,
    `title     = {${c.title}}`,
    `${a.proceedings ? "booktitle" : "journal  "} = {${a.container}}`,
    `year      = {${c.year}}`,
    `volume    = {${a.volume}}`,
    ...(a.issue ? [`number    = {${a.issue}}`] : []),
    `pages     = {${a.pages.replace("-", "--")}}`,
    c.doi ? `doi       = {${c.doi}}` : `url       = {${link}}`,
  ];
  return {
    apa: `${apaAuthors} (${c.year}). ${c.title}. ${a.container}, ${a.volume}${issue}, ${pages}. ${link}`,
    ieee: `${ieeeAuthors}, "${c.title}," ${a.container}, vol. ${a.volume}, ${a.issue ? `no. ${a.issue}, ` : ""}pp. ${pages}, ${c.year}. [Online]. Available: ${link}`,
    bibtex: `@${a.proceedings ? "inproceedings" : "article"}{${key},\n  ${fields.join(",\n  ")}\n}`,
  };
}
