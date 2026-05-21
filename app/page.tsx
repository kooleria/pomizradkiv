import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StatBand from "@/components/StatBand";
import About from "@/components/About";
import Program from "@/components/Program";
import AIMatching from "@/components/AIMatching";
import Pricing from "@/components/Pricing";
import Hosts from "@/components/Hosts";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ backgroundColor: "#000000", minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <StatBand />
      <About />
      <Program />
      <AIMatching />
      <Pricing />
      <Hosts />
      <FAQ />
      <Footer />
    </main>
  );
}
