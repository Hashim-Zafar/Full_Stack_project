import Navbar from "@/components/landing/Navbar/Navbar";
import Hero from "@/components/landing/Hero/Hero";
import Foundation from "@/components/landing/Foundation/Foundation";
import About from "@/components/landing/About/About";
import Services from "@/components/landing/Services/Services";
import Testimonials from "@/components/landing/Testimonials/Testimonials";
import SpecialOffer from "@/components/landing/SpecialOffer/SpecialOffer";
import Team from "@/components/landing/Team/Team";
import Faq from "@/components/landing/Faq/Faq";
import Footer from "@/components/landing/Footer/Footer";

/** Landing page — a Server Component; only small interactive pieces hydrate. */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Foundation />
        <About />
        <Services />
        <Testimonials />
        <SpecialOffer />
        <Team />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
