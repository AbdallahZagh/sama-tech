import { EsgHero } from "../components/sections/esg/EsgHero";
import EsgAbout from "../components/sections/esg/EsgAbout";
import EsgInsights from "../components/sections/esg/EsgInsights";
import EsgProcess from "../components/sections/esg/EsgProcess";
import EsgIndustries from "../components/sections/esg/EsgIndustries";
import CTA from "../components/layout/CTA";

export default function Esg() {
  return (
    <main className="bg-[#FEFEFF] min-h-screen pb-20">
        <EsgHero/>
    <EsgAbout/>
    <EsgInsights/>
    <EsgProcess/>
    <EsgIndustries/>
    <section className="px-6 bg-linear-180 from-[#FEFEFF] from- via-[#EFF4FF] to-[#EFF4FF] ">
       <CTA/>
    </section>
    </main>
  );
}