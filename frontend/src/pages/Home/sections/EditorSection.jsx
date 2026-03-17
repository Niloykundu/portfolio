export default function EditorSection({ profile, worksCount }) {
  const imageUrl = profile?.avatar || "";
  return (
    <section id="process" className="section split">
      <div className="about-media" data-aos="fade-right">
        {imageUrl ? (
          <img src={imageUrl} alt={profile?.name || "Editor"} />
        ) : (
          <div className="about-placeholder">
            <div className="about-glow" />
          </div>
        )}
      </div>
      <div className="about-content" data-aos="fade-left">
        <p className="eyebrow">The Editor</p>
        <h2 className="section-title">Crafting experiences, not just cuts.</h2>
        <p className="lead">
          With over a decade behind the timeline, I specialize in the psychological flow of narrative. Every frame is a
          choice, every transition a heartbeat. I work at the intersection of technical precision and creative intuition.
        </p>
        <div className="stats stats-inline">
          <div className="stat">
            <div className="stat-value">{profile?.experience || "10+"}</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat">
            <div className="stat-value">{worksCount ? `${worksCount}+` : "200+"}</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
        </div>
        <a className="text-link" href="#expertise">Learn more about my process ?</a>
      </div>
    </section>
  );
}
