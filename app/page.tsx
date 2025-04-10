import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import CarCatalogue from "@/components/home/CarCatalogue";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <CarCatalogue />
      <Testimonials />
      <Footer />
    </main>
  );
}
