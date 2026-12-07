import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import RealScreens from "@/components/sections/RealScreens";
import Starting from "@/components/sections/Starting";
import Faq from "@/components/sections/Faq";

// Secciones pesadas o interactivas, en chunks aparte. Ojo: como se renderizan en el servidor, sus chunks se
// descargan igual al cargar la página para hidratar; dynamic() las separa, pero no retrasa su carga.
const CutInternet = dynamic(() => import("@/components/sections/CutInternet"));
const DayStory = dynamic(() => import("@/components/sections/DayStory"));
const MixedPayment = dynamic(() => import("@/components/sections/MixedPayment"));
const Modules = dynamic(() => import("@/components/sections/Modules"));
const Architecture = dynamic(() => import("@/components/sections/Architecture"));
const LeadForm = dynamic(() => import("@/components/sections/LeadForm"));

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1} className="focus-visible:ring-0">
        <Hero />
        <CutInternet />
        <DayStory />
        <MixedPayment />
        <Modules />
        <RealScreens />
        <Architecture />
        <Starting />
        <Faq />
        <LeadForm />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
