import { useEffect } from "react";
import AOS from "aos";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Works from "./components/Works.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { api } from "./api";
import { useMemo, useState } from "react";

export default function App() {
  const [profile, setProfile] = useState(null);
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", subject: "", message: "" });

  useEffect(() => {
    AOS.init({ duration: 900, easing: "ease-out-cubic", once: true, offset: 80 });
  }, []);

  useEffect(() => {
    async function load() {
      try {
        const [profileRes, worksRes] = await Promise.all([
          api.get("/public/profile"),
          api.get("/works")
        ]);
        setProfile(profileRes.data.profile || null);
        setWorks(worksRes.data.works || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const heroVideo = useMemo(() => works.find((w) => w.type === "video") || null, [works]);

  async function sendContact(e) {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/contact", contact);
      setMessage("Message sent. I will get back to you soon.");
      setContact({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setMessage(err?.response?.data?.message || "Failed to send message");
    }
  }

  return (
    <div className="page">
      <Navbar />
      <Hero profile={profile} works={works} heroVideo={heroVideo} />
      <Works works={works} loading={loading} />
      <About profile={profile} />
      <Contact
        contact={contact}
        setContact={setContact}
        sendContact={sendContact}
        message={message}
      />
      <Footer profile={profile} />
    </div>
  );
}
