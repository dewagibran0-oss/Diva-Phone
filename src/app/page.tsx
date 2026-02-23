import Navbar from "@/components/NavbarX";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ProductGrid from "@/components/ProductGrid";
import Promo from "@/components/Promo";
import Location from "@/components/StoreLocation";
import Finance from "@/components/FinancingSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <ProductGrid />
      <Promo />
      <Finance />
      <Location />
    </main>
  );
}