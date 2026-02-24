import CTA from "../components/layout/CTA";
import { IotHero } from "../components/sections/iot/IotHero";
import IotSmartProducts from "../components/sections/iot/IotSmartProducts";
import IotSolution from "../components/sections/iot/IotSolution";

export default function Iot() {
  return (
    <main className="bg-[#EFF4FF] min-h-screen pb-24">
        <IotHero/>
        <IotSolution/>
        <IotSmartProducts/>
    <section className="px-6 mt-60">
       <CTA/>
    </section>
    </main>
  );
}