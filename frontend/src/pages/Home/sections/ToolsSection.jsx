const tools = [
  {
    title: "Adobe Premiere Pro",
    desc: "Long-form narrative, commercial editing, and multi-camera synchronization with frame-perfect precision.",
    icon: "AP"
  },
  {
    title: "After Effects",
    desc: "Complex composites, dynamic motion graphics, and high-end visual effects to elevate every story.",
    icon: "AE"
  },
  {
    title: "DaVinci Resolve",
    desc: "Professional color grading, HDR mastering, and node-based visual processing for cinematic looks.",
    icon: "DR"
  }
];

export default function ToolsSection() {
  return (
    <section id="expertise" className="section">
      <div className="section-head" data-aos="fade-up">
        <div>
          <p className="eyebrow">Technical Arsenal</p>
          <h2 className="section-title">The Tools of the Trade</h2>
        </div>
      </div>
      <div className="tools-grid">
        {tools.map((tool, index) => (
          <article className="tool-card" key={tool.title} data-aos="fade-up" data-aos-delay={index * 80}>
            <div className="tool-icon">{tool.icon}</div>
            <h3>{tool.title}</h3>
            <p>{tool.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
