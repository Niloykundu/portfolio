import { apiBase } from "../api";

export default function Navbar() {
  return (
    <nav className="nav" data-aos="fade-down">
      <div className="logo">Rafid Edit</div>
      <div className="nav-links">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="nav-cta">{apiBase.replace("http://", "")}</div>
    </nav>
  );
}
