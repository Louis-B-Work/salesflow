import { AiPanel } from "@/components/sections/AiPanel";
import { Comparison } from "@/components/sections/Comparison";
import { Demo } from "@/components/sections/Demo";
import { Footer } from "@/components/sections/Footer";
import { HeroStage } from "@/components/sections/HeroStage";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Nav } from "@/components/sections/Nav";
import { Pricing } from "@/components/sections/Pricing";
import { Problem } from "@/components/sections/Problem";
import { Proof } from "@/components/sections/Proof";
import { SalesCrm } from "@/components/sections/SalesCrm";
import { DemoDialog } from "@/components/DemoDialog";
import { PageMotion } from "@/components/PageMotion";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-primary px-5 py-3 font-semibold text-on-primary focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <HeroStage />
        <div className="stage-next bg-bg">
          <Problem />
          <HowItWorks />
          <AiPanel />
          <SalesCrm />
          <Comparison />
          <Proof />
          <Pricing />
          <Demo />
        </div>
      </main>
      <Footer />
      <DemoDialog />
      <PageMotion />
    </>
  );
}
