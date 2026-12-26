import { projetoLinguagens } from "@/data/projetoslinguagens";
import { projetosFallback } from "@/data/projetosfallback";
import { separarProjetos, type Projeto } from "./projetos-logic.mjs";

export type { Projeto };

// Uma única chamada ao GitHub, no servidor, com cache de 1 hora (ISR).
// Se a API falhar ou limitar, usa o fallback local — nunca tela vazia.
export async function getProjetos(): Promise<{
  fixados: Projeto[];
  projetos: Projeto[];
}> {
  try {
    const res = await fetch(
      "https://api.github.com/users/idhelsi/repos?sort=created&direction=desc&per_page=100",
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const repos = await res.json();
    if (!Array.isArray(repos) || repos.length === 0) {
      throw new Error("GitHub API sem repositórios");
    }
    return separarProjetos(repos, projetoLinguagens);
  } catch {
    return separarProjetos(projetosFallback, projetoLinguagens);
  }
}
