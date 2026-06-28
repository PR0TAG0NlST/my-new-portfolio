import Head from "next/head";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Experience } from "@/sections/Experience";
import { Projects } from "@/sections/Projects";
import { Skills } from "@/sections/Skills";
import { Certifications } from "@/sections/Certifications";
import { Contact } from "@/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Shubham Jha — Instrumentation & Control Engineer</title>
        <meta
          name="description"
          content="Portfolio of Shubham Jha — Instrumentation & Control Engineer. Building intelligent systems across deep learning, industrial automation, and full-stack development."
        />
      </Head>

      <main className="pb-0">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
