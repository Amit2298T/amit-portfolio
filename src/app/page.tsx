import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />

        <section id="work" className="min-h-screen" />
        <section id="experience" />
        <section id="contact" />
      </main>
    </>
  );
}
