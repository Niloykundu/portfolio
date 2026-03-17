export default function Works({ works, loading }) {
  return (
    <section id="work" className="section">
      <div className="section-head" data-aos="fade-up">
        <h2>Featured Projects</h2>
        <p>{loading ? "Loading" : `${works.length} curated pieces`}</p>
      </div>
      <div className="grid">
        {works.map((work, index) => (
          <article className="card" key={work._id} data-aos="fade-up" data-aos-delay={index * 80}>
            <div className="media">
              {work.type === "video" ? (
                <video src={work.mediaUrl} controls playsInline />
              ) : (
                <img src={work.mediaUrl} alt={work.title} />
              )}
            </div>
            <div className="card-body">
              <h3>{work.title}</h3>
              <p>{work.description}</p>
              <div className="tags">
                {(work.tags || []).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
