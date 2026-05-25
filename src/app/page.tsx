import Navbar from "@/components/navbar";
import Hero from "@/components/sections/hero";
import Story from "@/components/sections/story";
import Services from "@/components/sections/services";
import Experience from "@/components/sections/experience";
import Products from "@/components/sections/products";
import Booking from "@/components/sections/booking";
import Insights from "@/components/sections/insights";
import CTA from "@/components/sections/cta";
import Footer from "@/components/sections/footer";
import WhatsAppButton from "@/components/whatsapp-btn";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <Story />
        <Services />
        <Experience />
        <Products />
        <Booking />
        <Insights />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
