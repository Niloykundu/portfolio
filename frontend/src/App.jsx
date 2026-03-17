import { useEffect } from "react";
import AOS from "aos";
import WorkPage from "./pages/Work/WorkPage.jsx";

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 900, easing: "ease-out-cubic", once: true, offset: 80 });
  }, []);

  return <WorkPage />;
}
