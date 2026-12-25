import type { Award, Paper } from "../../lib/portfolio";

export function fold(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}
export function yearOrder(a: string, b: string, oldest = false) {
  if (a === b) return 0;
  if (a === "unknown") return 1;
  if (b === "unknown") return -1;
  return oldest ? Number(a) - Number(b) : Number(b) - Number(a);
}
export function byDate(a: Paper, b: Paper, oldest = false) {
  const x = a.published ?? "",
    y = b.published ?? "";
  if (!!x !== !!y) return x ? -1 : 1;
  return (
    (oldest ? x.localeCompare(y) : y.localeCompare(x)) ||
    a.title.localeCompare(b.title, "en") ||
    a.id.localeCompare(b.id, "en")
  );
}
export function honors(paper: Paper, awards: Award[]) {
  return awards.filter((award) => award.paper_id === paper.id);
}
export function citation(paper: Paper) {
  return [
    paper.authors.map((a) => a.name).join(", "),
    paper.year && "(" + paper.year + ")",
    paper.title,
    paper.venue,
    doiUrl(paper.doi),
  ]
    .filter(Boolean)
    .join(". ");
}
function doiUrl(value: Paper["doi"]) {
  return value && /^10\.\d{4,9}\/\S+$/i.test(value)
    ? "https://doi.org/" + value
    : null;
}
export function resources(paper: Paper) {
  return [
    ["Publication record", doiUrl(paper.doi)],
    ["Full text", paper.full_text],
    ["Code", paper.code_url],
    ["Dataset access", paper.dataset_url],
  ].flatMap(([label, value]) => {
    if (!value || !label || !URL.canParse(value)) return [];
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? [{ label, href: url.href }]
      : [];
  });
}
