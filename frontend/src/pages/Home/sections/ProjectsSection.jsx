export default function ProjectsSection({ works }) {
  return (
    <section id="work" className="section">
      <div className="section-head" data-aos="fade-up">
        <div>
          <p className="eyebrow">Selected Projects</p>
          <h2 className="section-title">Visual Narratives</h2>
        </div>
        <p className="section-sub">A collection of high-impact commercials, music videos, and cinematic shorts.</p>
      </div>
      <div className="works-grid">
        {works.map((work, index) => (
          <article className="card" key={work._id} data-aos="fade-up" data-aos-delay={index * 80}>
            <div className="media">
              <img src={work.mediaUrl} alt={work.title} />
            </div>
            <div className="card-body">
              <span className="chip">{work.type}</span>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
