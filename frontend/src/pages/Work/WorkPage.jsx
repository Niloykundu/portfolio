import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import WorkHero from "./sections/WorkHero.jsx";
import WorkGrid from "./sections/WorkGrid.jsx";
import CaseStudy from "./sections/CaseStudy.jsx";
import WorkContactSection from "./sections/ContactSection.jsx";
import { workHero, workFilters, workGrid, caseStudy } from "./data/workData.js";

export default function WorkPage() {
  return (
    <div className="page work-page">
      <Navbar />
      <WorkHero data={workHero} filters={workFilters} />
      <WorkGrid items={workGrid} />
      <CaseStudy data={caseStudy} />
      <WorkContactSection />
      <Footer profile={{ name: "Lux Edit" }} />
    </div>
  );
}
