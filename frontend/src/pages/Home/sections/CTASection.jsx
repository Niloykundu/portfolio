export default function CTASection({ profile }) {
  const email = profile?.email || "hello@editorport.com";
  return (
    <section id="contact" className="section contact">
      <div className="contact-cta" data-aos="fade-up">
        <h2 className="cta-title">Ready to start your<br />next project?</h2>
        <a className="cta-mail" href={`mailto:${email}`}>{email}</a>
        <div className="cta-actions">
          <span className="cta-dot" />
          <span className="cta-dot" />
          <span className="cta-dot" />
        </div>
      </div>
    </section>
  );
}
