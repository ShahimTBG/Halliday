import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedWorkflow from "@/components/TrustedWorkflow";
import FeaturesGrid from "@/components/FeaturesGrid";
import ComparisonTable from "@/components/ComparisonTable";
import HowItWorks from "@/components/HowItWorks";
import Integrations from "@/components/Integrations";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustedWorkflow />
      <FeaturesGrid />
      <ComparisonTable />
      <HowItWorks />
      <Integrations />
      <ContactForm />
      <Footer />
    </main>
  );
}
