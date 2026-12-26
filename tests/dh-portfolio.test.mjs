import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("tema dh- do portfólio é oficial, documentado e só por tokens", () => {
  const theme = read("src/styles/dh/theme-portfolio.css");
  const readme = read("src/styles/dh/README.md");
  assert.match(theme, /\.dh-theme-portfolio/);
  assert.match(theme, /--dh-container: 1200px/);
  assert.match(theme, /--dh-grid-gap: 24px/);
  assert.match(readme, /Tema oficial/);
  assert.match(readme, /portfolio-hero-exception/);
  assert.match(readme, /portfolio-footer-exception/);
});

test("cards declaram start/end explícitos em mobile, tablet e desktop", () => {
  const cards = read("src/components/project-cards.tsx");
  for (const classe of [
    "dh-start-1",
    "dh-end-12",
    "dh-start-md-1",
    "dh-start-md-7",
    "dh-end-md-6",
    "dh-start-1024-1",
    "dh-start-1024-5",
    "dh-start-1024-9",
    "dh-end-1024-4",
  ]) {
    assert.match(cards, new RegExp(classe));
  }
  assert.doesNotMatch(cards, /style=\{\{/);
});

test("abas, títulos e Sobre mim entram no grid de 12 colunas", () => {
  const tabs = read("src/components/portfolio-tabs.tsx");
  const section = read("src/components/section.tsx");
  assert.match(tabs, /dh-section/);
  assert.match(tabs, /dh-grid/);
  assert.match(tabs, /dh-start-1 dh-end-12/);
  assert.match(section, /dh-grid portfolio-section-head/);
  assert.doesNotMatch(section, /grid-cols-/);
});
