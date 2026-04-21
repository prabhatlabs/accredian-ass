import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Stats from "@/components/Stats";
import AccredianEdge from "@/components/AccredianEdge";
import DomainExpertise from "@/components/DomainExpertise";
import TargetAudience from "@/components/TargetAudience";
import CATFramework from "@/components/CATFramework";
import DeliveryModel from "@/components/DeliveryModel";
import FAQs from "@/components/FAQs";
import Testimonials from "@/components/Testimonials";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Partners />
        <AccredianEdge />
        <DomainExpertise />
        <TargetAudience />
        <CATFramework />
        <DeliveryModel />
        <FAQs />
        <Testimonials />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
