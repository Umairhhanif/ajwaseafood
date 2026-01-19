import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Products from "@/components/sections/Products";
import ExportRegions from "@/components/sections/ExportRegions";
import Contact from "@/components/sections/Contact";
import Newsletter from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <ExportRegions />
      <Contact />
      <Newsletter />
      <Footer />
    </main>
  );
}
