"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { projetoImagens } from "@/data/projetosimg";
import type { Projeto } from "@/utils/projetos-logic.mjs";

const linguagemCores: Record<string, string> = {
  javascript: "bg-yellow-500 text-[#17161b] font-semibold",
  typescript: "bg-blue-600",
  php: "bg-purple-600",
  html: "bg-red-500 text-[#17161b] font-semibold",
  css: "bg-blue-500 text-[#17161b] font-semibold",
  tailwind: "bg-cyan-500 text-[#17161b] font-semibold",
  "c#": "bg-green-600 text-[#17161b] font-semibold",
  react: "bg-blue-400 text-[#17161b] font-semibold",
  next: "bg-black",
  node: "bg-green-500 text-[#17161b] font-semibold",
  laravel: "bg-red-600",
  python: "bg-blue-800",
  "next.js": "bg-black",
  prisma: "bg-teal-700",
  stripe: "bg-indigo-600",
  zustand: "bg-amber-700",
  zod: "bg-blue-700",
  firebase: "bg-orange-500 text-[#17161b] font-semibold",
  mui: "bg-sky-700",
  "styled components": "bg-pink-600",
};

// Cards já chegam renderizados do servidor; o cliente só gira as imagens.
export const ProjectCards = ({ projetos }: { projetos: Projeto[] }) => {
  const [imagemAtual, setImagemAtual] = useState<Record<string, number>>({});

  useEffect(() => {
    const interval = setInterval(() => {
      setImagemAtual((prev) => {
        const novo = { ...prev };
        for (const item of projetos) {
          const nome = item.name.toLowerCase();
          const imagens = projetoImagens[nome];
          if (imagens && imagens.length > 1) {
            novo[nome] = ((prev[nome] ?? 0) + 1) % imagens.length;
          }
        }
        return novo;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [projetos]);

  return (
    <>
      {projetos.map((item, index) => {
        const nome = item.name.toLowerCase();
        const imagens = projetoImagens[nome];
        const imagemParaMostrar =
          imagens && imagens.length > 0
            ? imagens[imagemAtual[nome] ?? 0]
            : `https://opengraph.githubassets.com/1/idhelsi/${item.name}`;

        const posicaoMd = index % 2 === 0 ? "dh-start-md-1" : "dh-start-md-7";
        const posicaoDesktop =
          index % 3 === 0
            ? "dh-start-1024-1"
            : index % 3 === 1
              ? "dh-start-1024-5"
              : "dh-start-1024-9";

        return (
          <article
            key={item.id}
            className={`dh-start-1 dh-end-12 ${posicaoMd} dh-end-md-6 ${posicaoDesktop} dh-end-1024-4 flex flex-col overflow-hidden rounded-lg bg-[#17161b] p-3 shadow-lg`}
          >
            <a
              href={item.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[#dfdfe4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdfe4]"
            >
              <Image
                alt={`Imagem do projeto ${item.name}`}
                className="mb-4 h-44 w-full rounded-lg object-cover"
                height={352}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                src={imagemParaMostrar}
                width={600}
              />
              <h4 className="mb-2 text-xl font-bold text-titulo">{item.name}</h4>
              <div className="flex flex-wrap gap-2">
                {(item.languages.length
                  ? item.languages
                  : [item.language || "Desconhecida"]
                ).map((language) => (
                  <span
                    key={language}
                    className={`${linguagemCores[language.toLowerCase()] || "bg-gray-500 text-white"} rounded px-2 py-1 ${linguagemCores[language.toLowerCase()]?.includes("text-") ? "" : "text-white"}`}
                  >
                    {language}
                  </span>
                ))}
              </div>
              <p className="mt-2 h-20 text-[#798189]">{item.description}</p>
            </a>
            {item.homepage ? (
              <a
                href={item.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-block pt-2 font-bold text-[#dfdfe4] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfdfe4]"
              >
                Ver ao vivo ↗
              </a>
            ) : null}
          </article>
        );
      })}
    </>
  );
};
