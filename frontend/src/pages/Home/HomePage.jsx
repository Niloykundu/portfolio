import Navbar from "../../components/Navbar.jsx";
import Hero from "./sections/HeroSection.jsx";
import Projects from "./sections/ProjectsSection.jsx";
import Editor from "./sections/EditorSection.jsx";
import Tools from "./sections/ToolsSection.jsx";
import CTA from "./sections/CTASection.jsx";
import Footer from "../../components/Footer.jsx";
import { demoProfile, demoWorks } from "./data/demoData.js";

export default function HomePage() {
  return (
    <div className="page">
      <Navbar />
      <Hero profile={demoProfile} works={demoWorks} />
      <Projects works={demoWorks} />
      <Editor profile={demoProfile} worksCount={demoWorks.length} />
      <Tools />
      <CTA profile={demoProfile} />
      <Footer profile={demoProfile} />
    </div>
  );
}
