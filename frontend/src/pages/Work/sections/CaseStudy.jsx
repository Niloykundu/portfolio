export default function CaseStudy({ data }) {
  return (
    <section className="case-study" data-aos="fade-up">
      <div className="case-card">
        <div className="case-content">
          <span className="case-label">{data.label}</span>
          <h3>{data.title}</h3>
          <p>{data.description}</p>
          <div className="case-meta">
            <div>
              <span className="meta-label">Duration</span>
              <strong>{data.duration}</strong>
            </div>
            <div>
              <span className="meta-label">Platform</span>
              <strong>{data.platform}</strong>
            </div>
            <div>
              <span className="meta-label">Software</span>
              <strong>{data.software}</strong>
            </div>
            <div>
              <span className="meta-label">Role</span>
              <strong>{data.role}</strong>
            </div>
          </div>
          <div className="case-actions">
            <button type="button" className="btn">? Watch Full Video</button>
            <button type="button" className="btn secondary">View Storyboard</button>
          </div>
        </div>
        <div className="case-media">
          <span className="case-tag">{data.tag}</span>
          <img src={data.image} alt={data.title} />
          <button className="play-btn" type="button">?</button>
        </div>
      </div>
    </section>
  );
}
