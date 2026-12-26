import { Section } from "./section";
import type { Projeto } from "@/utils/projetos-logic.mjs";

export const ProjectsTab = ({
  fixados,
  projetos,
}: {
  fixados: Projeto[];
  projetos: Projeto[];
}) => <Section fixados={fixados} projetos={projetos} />;
