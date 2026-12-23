
import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import AppointmentBanner from "@/components/home/AppointmentBanner";
import Gallery from "@/components/home/Gallery";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <AppointmentBanner />
      <Gallery />
      <Footer />
    </main>
  );
}
