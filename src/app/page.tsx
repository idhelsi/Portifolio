import { PortfolioHome } from "@/components/home/portfolio-home";
import { projetosFallback } from "@/data/projetosfallback";
import { getProjetos } from "@/utils/api";
import type { Projeto } from "@/utils/projetos-logic.mjs";

/* Vitrine curada: só os projetos aprovados no fallback entram na página
   (28 = 6 fixados + 22), com descrição/homepage do snapshot aprovado.
   Repositório novo no GitHub não aparece sozinho; para incluir ou
   atualizar um texto, editar projetosfallback.ts. Isso mantém fora da
   página projetos internos e lojas de clientes. */
const vitrine = new Map(
  projetosFallback.map((projeto) => [projeto.name.toLowerCase(), projeto]),
);

const curar = (projetos: Projeto[]) =>
  projetos
    .filter((projeto) => vitrine.has(projeto.name.toLowerCase()))
    .map((projeto) => {
      const aprovado = vitrine.get(projeto.name.toLowerCase());
      return {
        ...projeto,
        description: aprovado?.description ?? projeto.description,
        homepage:
          aprovado && "homepage" in aprovado
            ? (aprovado.homepage as string)
            : null,
      };
    });

const Page = async () => {
  const { fixados, projetos } = await getProjetos();
  return (
    <PortfolioHome fixados={curar(fixados)} projetos={curar(projetos)} />
  );
};

export default Page;
