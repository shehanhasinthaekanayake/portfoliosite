import { About } from "@/sections/About";
import { Approach } from "@/sections/Approach";
import { Contact } from "@/sections/Contact";
import { Experience } from "@/sections/Experience";
import { Expertise } from "@/sections/Expertise";
import { Hero } from "@/sections/Hero";
import { Work } from "@/sections/Work";
import { Writing } from "@/sections/Writing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Approach />
      <Work />
      <Experience />
      <Expertise />
      <Writing />
      <About />
      <Contact />
    </>
  );
}
