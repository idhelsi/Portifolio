import { Hero } from "@/components/hero"
import { Footer } from "@/components/footer"
import { CardItem } from "@/components/card-item"
import { FixedCardItem } from "@/components/fixed-card-item"
import { PortfolioTabs } from "@/components/portfolio-tabs"


const Page = () => {
  return (
    <div className="w-full  min-h-screen  overflow-hidden">
        <Hero 
          name=" Douglas"
          prof="Desenvolvedor Front-End | React, TypeScript e Liferay"
          description="Trabalho com React, TypeScript, Next.js, JavaScript, HTML, CSS, Tailwind CSS, Liferay e PHP"
        />

        <PortfolioTabs />
        
        <Footer />
    </div>
  )
}

export default Page