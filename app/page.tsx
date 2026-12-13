import Brew from "@/components/Brew";
import Enquiry from "@/components/Enquiry";
import { EnquiryCoffeesProvider } from "@/components/EnquiryCoffees";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Proof from "@/components/Proof";
import RevealObserver from "@/components/RevealObserver";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      {/* Shares the coffees added from the cards with the enquiry form. */}
      <EnquiryCoffeesProvider>
        <main>
          <Hero />
          <Proof />
          <Products />
          <Story />
          <Brew />
          <Testimonials />
          <Faq />
          <Enquiry />
          <FinalCta />
        </main>
      </EnquiryCoffeesProvider>
      <Footer />
      {/* Rendered last, so its effect runs once the sections above have
          hydrated and adding is-revealed can't clash with hydration. */}
      <RevealObserver />
    </>
  );
}
