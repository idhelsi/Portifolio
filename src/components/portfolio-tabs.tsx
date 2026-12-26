"use client";

import { useState } from "react";
import { AboutTab } from "./about-tab";
import { ProjectsTab } from "./projects-tab";
import type { Projeto } from "@/utils/projetos-logic.mjs";

type Tab = "projects" | "about";

export const PortfolioTabs = ({ fixados, projetos }: { fixados: Projeto[]; projetos: Projeto[] }) => {
  const [activeTab, setActiveTab] = useState<Tab>("projects");

  return (
    <section className="dh-section" aria-label="Projetos e sobre mim">
      <div className="dh-grid">
        <div className="dh-start-1 dh-end-12">
          <div className="portfolio-grid-compensation mb-8 flex rounded-full bg-[#17161b] p-1" role="tablist" aria-label="Abas do portfólio">
            <button type="button" role="tab" aria-selected={activeTab === "projects"} onClick={() => setActiveTab("projects")} className={`flex-1 rounded-full px-5 py-3 font-bold transition ${activeTab === "projects" ? "bg-[#dfdfe4] text-[#17161b]" : "text-[#a7adb8]"}`}>Projetos</button>
            <button type="button" role="tab" aria-selected={activeTab === "about"} onClick={() => setActiveTab("about")} className={`flex-1 rounded-full px-5 py-3 font-bold transition ${activeTab === "about" ? "bg-[#dfdfe4] text-[#17161b]" : "text-[#a7adb8]"}`}>Sobre mim</button>
          </div>
        </div>
      </div>
      {activeTab === "projects" ? (
        <ProjectsTab fixados={fixados} projetos={projetos} />
      ) : (
        <div className="dh-grid">
          <div className="dh-start-1 dh-end-12">
            <div className="portfolio-grid-compensation">
              <AboutTab />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
