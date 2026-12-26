import { ProjectCards } from "./project-cards";
import type { Projeto } from "@/utils/projetos-logic.mjs";

export const Section = ({
  fixados,
  projetos,
}: {
  fixados: Projeto[];
  projetos: Projeto[];
}) => (
  <section className="mx-auto max-w-6xl">
    <div className="mt-3 md:-mt-5">
      <h3 className="mb-4 ml-3 text-2xl font-bold text-[#dfdfe4] lg:ml-0 lg:inline-block lg:border-b-2 lg:border-[#798189]">
        Fixados
      </h3>
      <div className="grid grid-cols-1 gap-6 px-2 md:grid-cols-2 lg:grid-cols-3 lg:px-0">
        <ProjectCards projetos={fixados} />
      </div>
    </div>

    <div className="mt-8">
      <h3 className="mb-4 ml-3 text-2xl font-bold text-[#dfdfe4] lg:ml-0 lg:inline-block lg:border-b-2 lg:border-[#798189]">
        Projetos
      </h3>
      <div className="grid grid-cols-1 gap-6 px-2 md:grid-cols-2 lg:grid-cols-3 lg:px-0">
        <ProjectCards projetos={projetos} />
      </div>
    </div>
  </section>
);
