import CTA from "../components/layout/CTA";
import CrmAbout from "../components/sections/crm/CrmAbout";
import { CrmHero } from "../components/sections/crm/CrmHero";
import CrmLifecycle from "../components/sections/crm/CrmLifecycle";
import CrmOperationalModules from "../components/sections/crm/CrmOperationalModules";
import CrmGovernance from "../components/sections/crm/CrmGovernance";
import CrmIntelligence from "../components/sections/crm/CrmIntelligence";
import CrmMeetingRooms from "../components/sections/crm/CrmMeetingRooms";

export default function Esg() {
  return (
    <main className="bg-[#EFF4FF] min-h-screen pb-24">
        <CrmHero/>
        <CrmAbout/>
        <CrmLifecycle/>
        <CrmOperationalModules/>
        <CrmGovernance/>
        <CrmMeetingRooms/>
        <CrmIntelligence/>
    <section className="px-6">
       <CTA/>
    </section>
    </main>
  );
}