import Characters from "@/components/Characters";
import Faq from "@/components/Faq";
import Footer, { FinalCta } from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Features, HowItWorks } from "@/components/HowItWorks";
import { OrderProvider } from "@/components/OrderContext";
import OrderWizard from "@/components/OrderWizard";
import Packages from "@/components/Packages";
import { PaymentReturn } from "@/components/ResultModal";
import SamplePlayer from "@/components/SamplePlayer";

export default function Home() {
  return (
    <OrderProvider>
      <Header />
      <main>
        <Hero />
        <SamplePlayer />
        <HowItWorks />
        <Characters />
        <Features />
        <Packages />
        <OrderWizard />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <PaymentReturn />
    </OrderProvider>
  );
}
