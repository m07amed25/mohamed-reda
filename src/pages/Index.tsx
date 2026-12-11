import About from "@/components/about/About";
import CvSection from "@/components/cv/CvSection";
import { BrandLogo } from "@/components/hero/brand-logo";
import { CursorFollower } from "@/components/hero/cursor-follower";
import { Hero } from "@/components/hero/hero";
import Navbar from "@/components/Navbar";
import Philosophy from "@/components/philosophy/Philosophy";
import SelectedWork from "@/components/SelectedWork";
import TechSkills from "@/components/skills/TechSkills";
import { Bookademo3 } from "@/components/ui/book-a-demo-3";
import { Footer } from "@/components/ui/footer";

export { Mail } from "lucide-react";
export {
  FaGithub as Github,
  FaInstagram as Instagram,
  FaLinkedin as Linkedin,
} from "react-icons/fa6";

const Index = () => (
  <div id="top" tabIndex={-1} className="min-h-screen relative bg-black selection:bg-white selection:text-black">
    <Navbar />
    <BrandLogo />
    <CursorFollower />
    <Hero />
    <div id="about" />
    <About />
    <TechSkills />

    <div className="relative z-20">
      <SelectedWork />
    </div>
    <Philosophy />
    <CvSection />
    <Bookademo3 />
    <Footer />
  </div>
);

export default Index;
