
import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Hero />
    </main>
  );
}
