import Image from "next/image";
import { projetoImagens } from "@/data/projetosimg";
import type { Projeto } from "@/utils/projetos-logic.mjs";
import { ScrollEffects } from "./scroll-effects";
import "@/styles/portfolio-home.css";

/* Página inicial no layout aprovado por Douglas (2026-12-27):
   hero editorial, 01 Fixados (lista + painel sticky), 02 projetos,
   03 Como eu trabalho, 04 Sobre + skills, contato e rodapé.
   Conteúdo dos projetos vem dos dados reais (fallback/GitHub);
   a vitrine é curada em src/app/page.tsx. */

const imagemDoProjeto = (projeto: Projeto) =>
  projetoImagens[projeto.name.toLowerCase()]?.[0] ?? null;

/* projeto-pizza: a screenshot fonte tem "undefined" gravado; a imagem
   exibida é ilustração geométrica dh- identificada como tal. */
const altDaImagem = (projeto: Projeto) =>
  projeto.name.toLowerCase() === "projeto-pizza"
    ? `Ilustração geométrica do projeto ${projeto.name}`
    : `Screenshot do projeto ${projeto.name}`;

const descricaoDoProjeto = (projeto: Projeto) =>
  projeto.description ||
  (projeto.name.toLowerCase() === "idhelsi"
    ? "Repositório de perfil do GitHub, sem descrição cadastrada."
    : "");

/* Chips neutros e poucos (QA/RH 2026-12-29): no máximo 4 tecnologias
   por projeto, todas na paleta amarelo/grafite; o restante vira "+N"
   com os nomes no title — sem arco-íris competindo com o conteúdo. */
const Chips = ({ projeto }: { projeto: Projeto }) => {
  const visiveis = projeto.languages.slice(0, 4);
  const restantes = projeto.languages.slice(4);
  return (
    <ul className="dh-chips">
      {visiveis.length ? (
        <>
          {visiveis.map((linguagem) => (
            <li key={linguagem} className="dh-chip dh-chip-outline">
              {linguagem}
            </li>
          ))}
          {restantes.length ? (
            <li
              className="dh-chip dh-chip-outline"
              title={restantes.join(", ")}
            >
              +{restantes.length}
            </li>
          ) : null}
        </>
      ) : (
        <li className="dh-chip dh-chip-outline">Perfil do GitHub</li>
      )}
    </ul>
  );
};

const LinksDoProjeto = ({ projeto }: { projeto: Projeto }) => (
  <>
    <a
      className="dh-link dh-link-plain"
      href={projeto.html_url}
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub &#8599;
    </a>
    {projeto.homepage ? (
      <a
        className="dh-link"
        href={projeto.homepage}
        target="_blank"
        rel="noopener noreferrer"
      >
        Ver ao vivo &#8599;
      </a>
    ) : null}
  </>
);

const CabecalhoSecao = ({
  numero,
  eyebrow,
  titulo,
  lead,
}: {
  numero: string;
  eyebrow: string;
  titulo: string;
  lead?: string;
}) => (
  <div className="dh-section-head dh-reveal" data-num={numero}>
    <p className="dh-eyebrow">{eyebrow}</p>
    <h2 className="dh-section-title">{titulo}</h2>
    {lead ? <p className="dh-section-lead">{lead}</p> : null}
  </div>
);

const fases = [
  {
    titulo: "Especificar",
    descricao:
      "Defino o problema, o escopo e os critérios de aceite antes de escrever código.",
  },
  {
    titulo: "Gerar com agentes por função",
    descricao:
      "Uso agentes de IA por especialidade — front-end, design e QA — para acelerar a primeira versão.",
  },
  {
    titulo: "Revisar",
    descricao:
      "Leio e questiono cada trecho gerado, ajustando o que não atende ao padrão do projeto.",
  },
  {
    titulo: "Testar e proteger",
    descricao:
      "Rodo build e testes, confiro o visual em desktop e mobile e faço varredura de segredos antes de entregar.",
  },
  {
    titulo: "Entregar",
    descricao:
      "Publico só o que passou pela revisão, com o resultado conferido no ambiente real.",
  },
];

const gruposSkills = [
  {
    titulo: "Stack principal",
    itens: [
      "React",
      "TypeScript",
      "Next.js",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  { titulo: "Plataformas e back-end", itens: ["Liferay", "PHP", "Node", "Docker"] },
];

const navLinks = [
  { href: "#projetos", rotulo: "Projetos" },
  { href: "#como-trabalho", rotulo: "Como trabalho" },
  { href: "#sobre", rotulo: "Sobre" },
  { href: "#contato", rotulo: "Contato" },
];

export const PortfolioHome = ({
  fixados,
  projetos,
}: {
  fixados: Projeto[];
  projetos: Projeto[];
}) => {
  return (
    <div className="dh-home">
      <ScrollEffects />
      <div className="dh-progress" aria-hidden="true" />

      <header className="dh-header">
        <div className="dh-container dh-header-inner">
          <a className="dh-brand" href="#topo">
            Douglas Peltier<span className="dh-brand-dot">.</span>
          </a>
          <nav className="dh-nav" aria-label="Seções do portfólio">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.rotulo}
              </a>
            ))}
          </nav>
          <a
            className="dh-btn dh-btn-primary dh-btn-sm"
            href="/curriculo-douglas-frontend.pdf"
            download="curriculo-douglas-frontend.pdf"
          >
            Currículo
          </a>
        </div>
      </header>

      <main id="topo">
        {/* Hero: layout editorial assimétrico do Douglas */}
        <section className="dh-hero">
          <div className="dh-container dh-hero-inner">
            <div className="dh-hero-grid">
              <div className="dh-hero-text">
                <p className="dh-status">
                  <span className="dh-status-dot" aria-hidden="true" />
                  Disponível para oportunidade remota
                </p>
                <p className="dh-eyebrow">
                  Desenvolvedor front-end — remoto, Brasil
                </p>
                <h1 className="dh-hero-title">
                  <span className="dh-hero-title-line">Douglas Peltier</span>
                  <span className="dh-hero-title-accent">
                    front-end com React e TypeScript
                  </span>
                </h1>
                <p className="dh-hero-note">
                  Desenvolvimento assistido por IA — a{" "}
                  <strong>responsabilidade técnica é minha</strong>.
                </p>
                <ul className="dh-badges">
                  {[
                    "React",
                    "TypeScript",
                    "Next.js",
                    "Liferay",
                    "Tailwind",
                    "PHP", "Node", "Docker"].map((badge) => (
                    <li key={badge} className="dh-badge">
                      {badge}
                    </li>
                  ))}
                </ul>
                <div className="dh-cta-row">
                  <a className="dh-btn dh-btn-primary" href="#projetos">
                    Ver projetos
                  </a>
                  <a
                    className="dh-btn dh-btn-ghost"
                    href="/curriculo-douglas-frontend.pdf"
                    download="curriculo-douglas-frontend.pdf"
                  >
                    Baixar currículo
                  </a>
                </div>
                <div className="dh-social-row">
                  <a
                    href="https://www.instagram.com/idhelsi/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram &#8599;
                  </a>
                  <a
                    href="https://www.linkedin.com/in/douglas-peltier"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn &#8599;
                  </a>
                  <a
                    href="https://github.com/idhelsi"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub &#8599;
                  </a>
                </div>
              </div>
              <figure className="dh-hero-photo">
                <div className="dh-hero-photo-frame">
                  <Image
                    src="/imagens/foto-sem-pontinhos-brancos.webp"
                    alt="Foto de Douglas Peltier"
                    width={837}
                    height={940}
                    priority
                    quality={95}
                    sizes="(max-width: 991px) 420px, 480px"
                  />
                </div>
              </figure>
            </div>
            <div className="dh-mockup-wrap">
              <div className="dh-browser">
                <div className="dh-browser-bar">
                  <span className="dh-browser-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="dh-browser-url">
                    Apetiz — produto próprio
                  </span>
                </div>
                <Image
                  className="dh-browser-img-contain"
                  src="/projimg/apetiz-landing.webp"
                  alt="Página inicial inteira da Apetiz, SaaS multi-restaurante com cardápio online e pedido no WhatsApp; lojas da imagem são demonstrativas"
                  width={1852}
                  height={917}
                  sizes="(max-width: 991px) 100vw, 1010px"
                />
              </div>
              <p className="dh-mockup-caption">
                Apetiz — SaaS multi-restaurante com Next.js, React,
                TypeScript, Prisma, PostgreSQL e design system dh-.
                Produto próprio em validação, código privado. Lojas da
                imagem são demonstrativas.
              </p>
            </div>
          </div>
        </section>

        {/* 01 Fixados */}
        <section className="dh-section" id="projetos">
          <div className="dh-container">
            <CabecalhoSecao
              numero="01"
              eyebrow="01 — Fixados"
              titulo="Projetos em destaque"
              lead="Os projetos que eu escolhi apresentar primeiro."
            />
            <div className="dh-vitrine">
              <ol className="dh-fix-list">
                {fixados.map((projeto, indice) => {
                  const imagem = imagemDoProjeto(projeto);
                  return (
                    <li key={projeto.id} className="dh-fix-item dh-reveal">
                      {imagem ? (
                        <span className="dh-fix-media">
                          <Image
                            className="dh-fix-img"
                            src={imagem}
                            alt={altDaImagem(projeto)}
                            width={800}
                            height={450}
                            sizes="(max-width: 991px) 100vw, 1px"
                          />
                        </span>
                      ) : null}
                      <span className="dh-fix-num">
                        {String(indice + 1).padStart(2, "0")} /{" "}
                        {String(fixados.length).padStart(2, "0")}
                      </span>
                      <h3 className="dh-fix-name">{projeto.name}</h3>
                      <p className="dh-fix-desc">
                        {descricaoDoProjeto(projeto)}
                      </p>
                      <Chips projeto={projeto} />
                      <div className="dh-fix-links">
                        <LinksDoProjeto projeto={projeto} />
                      </div>
                    </li>
                  );
                })}
              </ol>
              <aside className="dh-panel" aria-hidden="true">
                <div className="dh-panel-frame">
                  <div className="dh-panel-shot">
                    {fixados.map((projeto) => {
                      const imagem = imagemDoProjeto(projeto);
                      return imagem ? (
                        <Image
                          key={projeto.id}
                          src={imagem}
                          alt=""
                          width={800}
                          height={450}
                          sizes="480px"
                        />
                      ) : null;
                    })}
                  </div>
                  <div className="dh-panel-caption">
                    {fixados.map((projeto, indice) => (
                      <span
                        key={projeto.id}
                        className={indice === 0 ? "is-active" : undefined}
                      >
                        <em className="dh-panel-count">
                          {String(indice + 1).padStart(2, "0")}/
                          {String(fixados.length).padStart(2, "0")}
                        </em>
                        <strong>{projeto.name}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 02 Todos os projetos */}
        <section className="dh-section" id="todos">
          <div className="dh-container">
            <CabecalhoSecao
              numero="02"
              eyebrow="02 — Todos os projetos"
              titulo="Mais projetos"
              lead="Cada card leva ao repositório no GitHub; onde existe versão publicada, o link “Ver ao vivo” aparece também."
            />
            <ul className="dh-cards">
              {projetos.map((projeto) => {
                const imagem = imagemDoProjeto(projeto);
                const ehPerfil =
                  projeto.name.toLowerCase() === "idhelsi";
                return (
                  <li key={projeto.id} className="dh-card dh-reveal">
                    {imagem ? (
                      <Image
                        className="dh-card-img"
                        src={imagem}
                        alt={altDaImagem(projeto)}
                        width={800}
                        height={450}
                        sizes="(max-width: 767px) 100vw, 560px"
                      />
                    ) : (
                      <div className="dh-card-arte" aria-hidden="true">
                        <span>{projeto.name}</span>
                      </div>
                    )}
                    <div className="dh-card-body">
                      <h3 className="dh-card-name">
                        {projeto.name}
                        {ehPerfil ? (
                          <>
                            {" "}
                            <span className="dh-flag">
                              a decidir: fica ou sai?
                            </span>
                          </>
                        ) : null}
                      </h3>
                      <p className="dh-card-desc">
                        {descricaoDoProjeto(projeto)}
                      </p>
                      <Chips projeto={projeto} />
                      <div className="dh-card-links">
                        <LinksDoProjeto projeto={projeto} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 03 Como eu trabalho */}
        <section className="dh-section" id="como-trabalho">
          <div className="dh-container">
            <CabecalhoSecao
              numero="03"
              eyebrow="03 — Como eu trabalho"
              titulo="Processo em 5 fases"
              lead="Do problema à entrega, em cinco passos conferíveis."
            />
            <ol className="dh-phases">
              {fases.map((fase, indice) => (
                <li key={fase.titulo} className="dh-phase dh-reveal">
                  <span className="dh-phase-num">{indice + 1}</span>
                  <h3 className="dh-phase-title">{fase.titulo}</h3>
                  <p className="dh-phase-desc">{fase.descricao}</p>
                </li>
              ))}
            </ol>
            <p className="dh-quote dh-reveal">
              &ldquo;Só considero pronto o que consigo explicar, depurar e
              manter. A IA acelera a entrega —{" "}
              <span className="dh-quote-accent">
                a responsabilidade técnica continua sendo minha.
              </span>
              &rdquo;
            </p>
          </div>
        </section>

        {/* 04 Sobre + skills */}
        <section className="dh-section" id="sobre">
          <div className="dh-container">
            <CabecalhoSecao
              numero="04"
              eyebrow="04 — Sobre"
              titulo="Sobre mim"
            />
            <div className="dh-about">
              <div className="dh-about-text dh-reveal">
                <p>
                  Sou <strong>Douglas Peltier</strong>, desenvolvedor
                  front-end. Atuo
                  remotamente na{" "}
                  <strong>Petrosoft desde maio de 2025</strong>, construindo e
                  evoluindo interfaces web.
                </p>
                <p>
                  Estudo{" "}
                  <strong>
                    Análise e Desenvolvimento de Sistemas na Estácio
                  </strong>
                  , em andamento. Tenho inglês intermediário, espanhol
                  intermediário e disponibilidade para{" "}
                  <strong>início imediato em oportunidades remotas</strong>.
                </p>
                <p>
                  Busco código organizado, boa experiência para o usuário e
                  entregas consistentes em equipe.
                </p>
              </div>
              <div className="dh-reveal">
                {gruposSkills.map((grupo) => (
                  <div key={grupo.titulo} className="dh-skill-group">
                    <h3 className="dh-skill-title">{grupo.titulo}</h3>
                    <ul className="dh-skill-list">
                      {grupo.itens.map((item) => (
                        <li key={item} className="dh-badge">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Fechamento + contato */}
        <section className="dh-section dh-closing" id="contato">
          <div className="dh-container dh-closing-inner">
            <p className="dh-eyebrow">Contato</p>
            <h2 className="dh-closing-title dh-reveal">
              Aberto a oportunidade remota em front-end
            </h2>
            <p className="dh-closing-lead">
              Início imediato. O currículo completo está no PDF; para
              conversar, o caminho mais rápido é o WhatsApp ou o e-mail.
            </p>
            <div className="dh-contact-row">
              <a
                className="dh-btn dh-btn-primary"
                href="/curriculo-douglas-frontend.pdf"
                download="curriculo-douglas-frontend.pdf"
              >
                Baixar currículo
              </a>
              <a
                className="dh-btn dh-btn-ghost"
                href="https://wa.me/5595981205401"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <a
                className="dh-btn dh-btn-ghost"
                href="mailto:helsi_@hotmail.com"
              >
                E-mail
              </a>
              <a
                className="dh-btn dh-btn-ghost"
                href="https://www.linkedin.com/in/douglas-peltier/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="dh-btn dh-btn-ghost"
                href="https://github.com/idhelsi"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="dh-btn dh-btn-ghost"
                href="https://www.instagram.com/idhelsi/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="dh-footer">
        <div className="dh-container">
          <div className="dh-footer-row">
            <span className="dh-footer-copy">
              &copy; Douglas Peltier — desenvolvedor front-end
            </span>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.rotulo}
              </a>
            ))}
          </div>
          <p className="dh-wordmark" aria-hidden="true">
            Douglas Peltier<span className="dh-wordmark-dot">.</span>
          </p>
        </div>
      </footer>
    </div>
  );
};
