import { Hero } from "@/components/hero";
import { Footer } from "@/components/footer";
import { PortfolioTabs } from "@/components/portfolio-tabs";
import { getProjetos } from "@/utils/api";

const Page = async () => {
  const { fixados, projetos } = await getProjetos();
  return (
    <div className="dh-theme-portfolio min-h-screen w-full overflow-hidden">
      <Hero
        name=" Douglas"
        prof="Desenvolvedor Front-End | React, TypeScript e Liferay"
        description="Trabalho com React, TypeScript, Next.js, JavaScript, HTML, CSS, Tailwind CSS, Liferay e PHP."
      />
      <PortfolioTabs fixados={fixados} projetos={projetos} />
      <Footer />
    </div>
  );
};

export default Page;
