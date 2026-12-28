import { test } from "node:test";
import assert from "node:assert/strict";
import { separarProjetos, fixados } from "../src/utils/projetos-logic.mjs";

const repo = (name, extra = {}) => ({
  id: name.length,
  name,
  description: "d",
  html_url: `https://github.com/idhelsi/${name}`,
  language: "TypeScript",
  ...extra,
});

test("fixados saem na ordem aprovada, fora da lista geral", () => {
  const repos = [
    repo("Briefing-Marca"), repo("outro"), repo("projeto-pizza"),
    repo("Portifolio"), repo("Loja-giga-tech"), repo("whatsapp-clone"),
    repo("clone-twitter-frontend"), repo("expense-tracker"),
  ];
  const { fixados: f, projetos } = separarProjetos(repos, {});
  assert.deepEqual(f.map((r) => r.name.toLowerCase()), fixados);
  assert.deepEqual(projetos.map((r) => r.name), ["outro", "Loja-giga-tech"]);
});

test("linguagens reais vencem a linguagem única do GitHub", () => {
  const { projetos } = separarProjetos([repo("quiz")], {
    quiz: ["JavaScript", "CSS", "HTML"],
  });
  assert.deepEqual(projetos[0].languages, ["JavaScript", "CSS", "HTML"]);
});

test("sem mapa, usa language; sem language, lista vazia", () => {
  const { projetos } = separarProjetos(
    [repo("a"), repo("b", { language: null })], {},
  );
  assert.deepEqual(projetos[0].languages, ["TypeScript"]);
  assert.deepEqual(projetos[1].languages, []);
});

test("homepage ausente vira null e descrição nula vira vazia", () => {
  const { projetos } = separarProjetos(
    [repo("a", { description: null })], {},
  );
  assert.equal(projetos[0].homepage, null);
  assert.equal(projetos[0].description, "");
});
