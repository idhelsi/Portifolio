/**
 * @typedef {Object} Projeto
 * @property {number} id
 * @property {string} name
 * @property {string} description
 * @property {string} html_url
 * @property {string|null} homepage
 * @property {string|null} language
 * @property {string[]} languages
 */

// Lógica pura dos projetos (testável sem rede): separa fixados na ordem
// aprovada e anexa as linguagens reais de cada projeto.
export const fixados = [
  "projeto-pizza",
  "whatsapp-clone",
  "loja-giga-tech",
  "clone-twitter-frontend",
  "expense-tracker",
  "briefing-marca",
];

export function separarProjetos(repos, linguagensPorProjeto) {
  const comLinguagens = repos.map((repo) => {
    const nome = repo.name.toLowerCase();
    const linguagens = linguagensPorProjeto[nome];
    return {
      id: repo.id,
      name: repo.name,
      description: repo.description ?? "",
      html_url: repo.html_url,
      homepage: repo.homepage || null,
      language: repo.language ?? null,
      languages: linguagens?.length
        ? linguagens
        : repo.language
          ? [repo.language]
          : [],
    };
  });

  const fixadosOrdenados = comLinguagens
    .filter((repo) => fixados.includes(repo.name.toLowerCase()))
    .sort(
      (a, b) =>
        fixados.indexOf(a.name.toLowerCase()) -
        fixados.indexOf(b.name.toLowerCase()),
    );
  const demais = comLinguagens.filter(
    (repo) =>
      !fixados.includes(repo.name.toLowerCase()) &&
      repo.name.toLowerCase() !== "portifolio",
  );

  return { fixados: fixadosOrdenados, projetos: demais };
}
