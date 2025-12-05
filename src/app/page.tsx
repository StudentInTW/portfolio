import {
  Navbar,
  Hero,
  About,
  Projects,
  Skills,
  Certificates,
  Contact,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <Projects />
      <div className="section-divider" />
      <Skills />
      <div className="section-divider" />
      <Certificates />
      <div className="section-divider" />
      <Contact />
      <Footer />
      </main>
  );
}
