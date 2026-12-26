const steps = [
  {
    title: "Especificar",
    description:
      "Defino o problema, o escopo e os critérios de aceite antes de escrever código.",
  },
  {
    title: "Gerar com agentes por função",
    description:
      "Uso agentes de IA por especialidade — front-end, design e QA — para acelerar a primeira versão.",
  },
  {
    title: "Revisar",
    description:
      "Leio e questiono cada trecho gerado, ajustando o que não atende ao padrão do projeto.",
  },
  {
    title: "Testar e proteger",
    description:
      "Rodo build e testes, confiro o visual em desktop e mobile e faço varredura de segredos antes de entregar.",
  },
  {
    title: "Entregar",
    description:
      "Publico só o que passou pela revisão, com o resultado conferido no ambiente real.",
  },
];

export const AboutTab = () => (
  <div className="rounded-3xl bg-[#17161b] p-6 shadow-lg md:p-10">
    <h3 className="mb-4 text-2xl font-bold text-[#dfdfe4]">Sobre mim</h3>
    <div className="space-y-4 text-[#a7adb8]">
      <p>Sou Douglas Peltier, desenvolvedor front-end com foco em React, TypeScript e Liferay. Atuo remotamente na Petrosoft desde maio de 2025, construindo e evoluindo interfaces web.</p>
      <p>Estudo Análise e Desenvolvimento de Sistemas na Estácio, em andamento. Tenho inglês intermediário, espanhol intermediário e disponibilidade para início imediato em oportunidades remotas.</p>
      <p>Busco código organizado, boa experiência para o usuário e entregas consistentes em equipe.</p>
    </div>
    <h4 className="mb-4 mt-10 text-xl font-bold text-[#dfdfe4]">
      Como eu trabalho
    </h4>
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, index) => (
        <li key={step.title} className="rounded-2xl bg-[#25262a] p-4">
          <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#dfdfe4] font-bold text-[#17161b]">
            {index + 1}
          </span>
          <h5 className="mb-2 font-bold text-[#dfdfe4]">{step.title}</h5>
          <p className="text-sm text-[#a7adb8]">{step.description}</p>
        </li>
      ))}
    </ol>
    <p className="mt-6 font-bold text-[#dfdfe4]">
      Só considero pronto o que consigo explicar, depurar e manter. A IA
      acelera a entrega — a responsabilidade técnica continua sendo minha.
    </p>

    <div className="mt-6 flex flex-wrap gap-3">
      <a className="rounded-full bg-[#dfdfe4] px-5 py-2 font-bold text-[#17161b]" href="/curriculo-douglas-frontend.pdf" download="curriculo-douglas-frontend.pdf">Baixar currículo</a>
      <a className="rounded-full border border-[#798189] px-5 py-2 font-bold text-[#dfdfe4]" href="https://wa.me/5595981205401" target="_blank" rel="noreferrer">WhatsApp</a>
      <a className="rounded-full border border-[#798189] px-5 py-2 font-bold text-[#dfdfe4]" href="mailto:helsi_@hotmail.com">E-mail</a>
      <a className="rounded-full border border-[#798189] px-5 py-2 font-bold text-[#dfdfe4]" href="https://www.linkedin.com/in/douglas-peltier/" target="_blank" rel="noreferrer">LinkedIn</a>
      <a className="rounded-full border border-[#798189] px-5 py-2 font-bold text-[#dfdfe4]" href="https://github.com/idhelsi" target="_blank" rel="noreferrer">GitHub</a>
    </div>
  </div>
);
