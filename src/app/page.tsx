import {
  Navbar,
  Hero,
  Experience,
  Projects,
  Awards,
  Skills,
  Contact,
  Footer,
} from "@/components";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <main>
          <Hero />
          <Experience />
          <Projects />
          <Awards />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
