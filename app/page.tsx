import Brew from "@/components/Brew";
import Enquiry from "@/components/Enquiry";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Proof from "@/components/Proof";
import Story from "@/components/Story";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Proof />
        <Products />
        <Story />
        <Brew />
        <Faq />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
