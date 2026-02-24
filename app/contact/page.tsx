import ContactHero from "../components/sections/contact/ContactHero";
import ContactFormSection from "../components/sections/contact/ContactFormSection";

export default function ContactPage() {
  return (
    <main className="bg-[#EFF4FF] min-h-screen">
      <ContactHero />
      <ContactFormSection />
    </main>
  );
}