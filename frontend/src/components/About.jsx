export default function About({ profile }) {
  return (
    <section id="about" className="section split">
      <div data-aos="fade-right">
        <h2>About</h2>
        <p className="lead">
          {profile?.title || "Freelance Video Editor"}
        </p>
        <p>{profile?.bio || "Tell your story with pace, rhythm, and cinematic texture."}</p>
        <div className="info">
          <div>
            <span>Location</span>
            <strong>{profile?.location || "Remote / Global"}</strong>
          </div>
          <div>
            <span>Instagram</span>
            <strong>{profile?.socials?.instagram || "@yourhandle"}</strong>
          </div>
        </div>
      </div>
      <div className="about-card" data-aos="fade-left">
        <h3>Services</h3>
        <ul>
          <li>Short-form reels and social edits</li>
          <li>Brand films and product showcases</li>
          <li>Color grading and sound design</li>
          <li>Motion graphics integration</li>
        </ul>
      </div>
    </section>
  );
}
