import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Vision } from "@/components/site/Vision";
import { Experiences } from "@/components/site/Experiences";
import { Roadmap } from "@/components/site/Roadmap";
import { Closing } from "@/components/site/Closing";
import { Contact } from "@/components/site/Contact";
import { MasterBackground } from "@/components/site/MasterBackground";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="relative text-ivory">
      <MasterBackground />
      <Navbar />
      <Hero />
      <About />
      <Vision />
      <Experiences />
      <Roadmap />
      <Closing />
      <Contact />
    </main>
  );
}
