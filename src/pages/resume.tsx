import Head from "next/head";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Printer } from "lucide-react";
import { DescrambleText } from "@/components/DescrambleText";

export default function ResumePage() {
  return (
    <>
      <Head>
        <title>Digital Resume | Shubham Jha</title>
        <meta name="description" content="Digital Resume of Shubham Jha" />
      </Head>
      
      <main className="min-h-screen pb-0 pt-32 flex flex-col">
        <Navbar />
        
        <div className="section w-full max-w-5xl mx-auto flex-1 mb-20 flex flex-col">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-8">
            <h1 className="px-2 text-3xl font-bold tracking-tight text-pretty sm:text-5xl md:text-6xl">
              <DescrambleText text="Digital" />{" "}
              <span className="text-gradient-shimmer"><DescrambleText text="Resume" /></span>
            </h1>
            <a 
              href="/assets/Resume_Redacted.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-500/20 text-sm"
            >
              <Printer size={18} />
              Print / Download PDF
            </a>
          </div>
          
          <div className="group w-full h-[80vh] bg-white rounded-xl overflow-hidden shadow-2xl border border-(--card-border) hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all duration-300">
            <iframe 
              src="/assets/Resume_Redacted.pdf#toolbar=0" 
              className="w-full h-full border-none"
              title="Shubham Jha Resume"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
