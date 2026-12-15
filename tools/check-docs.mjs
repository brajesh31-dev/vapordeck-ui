import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const markdownFiles = (directory) => readdirSync(new URL(directory, root), { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
  .map((entry) => directory + entry.name);
const documents = [...markdownFiles("./"), ...markdownFiles("docs/")];
const source = (url) => readFileSync(url, "utf8").replace(/^\s*```[^\n]*\n[\s\S]*?^```\s*$/gm, "");
const slug = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, "").replaceAll(" ", "-");
let links = 0;
for (const file of documents) {
  const from = new URL(file, root);
  const text = source(from);
  const references = [
    ...[...text.matchAll(/\]\(([^\s)]+)\)/g)].map((match) => match[1]),
    ...[...text.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((match) => match[1])
  ];
  for (const link of references) {
    if (/^(https?:|mailto:)/i.test(link)) continue;
    const to = new URL(link, from);
    assert.ok(to.protocol === "file:" && to.pathname.startsWith(root.pathname), `${file}: link outside the checkout (${link})`);
    assert.ok(existsSync(to), `${file}: missing ${link}`);
    if (to.hash && to.pathname.endsWith(".md")) {
      const id = decodeURIComponent(to.hash.slice(1));
      const ids = [...source(to).matchAll(/^#{1,6} (.+)$/gm)].map((match) => slug(match[1]));
      assert.ok(ids.includes(id), `${file}: missing heading ${link}`);
    }
    links++;
  }
}
console.log(`Verified ${links} local documentation references across ${documents.length} files.`);
