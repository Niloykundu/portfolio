export default function Navbar() {
  return (
    <nav className="nav" data-aos="fade-down">
      <div className="logo">
        <span className="logo-mark">EP</span>
        <span className="logo-text">EditorPort</span>
      </div>
      <div className="nav-links">
        <a href="#work">Portfolio</a>
        <a href="#process">Process</a>
        <a href="#expertise">Expertise</a>
      </div>
      <a className="nav-cta-btn" href="#contact">Hire Me</a>
    </nav>
  );
}
