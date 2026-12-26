import { ProjectCards } from "./project-cards";
import type { Projeto } from "@/utils/projetos-logic.mjs";

export const Section = ({
  fixados,
  projetos,
}: {
  fixados: Projeto[];
  projetos: Projeto[];
}) => (
  <>
    <div className="dh-grid portfolio-section-head portfolio-section-head-fixados">
      <div className="dh-start-1 dh-end-12">
        <h3 className="portfolio-section-title text-2xl font-bold text-[#dfdfe4] lg:inline-block lg:border-b-2 lg:border-[#798189]">
          Fixados
        </h3>
      </div>
    </div>
    <div className="dh-grid">
      <ProjectCards projetos={fixados} />
    </div>

    <div className="dh-grid portfolio-section-head portfolio-section-head-projetos">
      <div className="dh-start-1 dh-end-12">
        <h3 className="portfolio-section-title text-2xl font-bold text-[#dfdfe4] lg:inline-block lg:border-b-2 lg:border-[#798189]">
          Projetos
        </h3>
      </div>
    </div>
    <div className="dh-grid">
      <ProjectCards projetos={projetos} />
    </div>
  </>
);
