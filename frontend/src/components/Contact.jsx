export default function Contact({ contact, setContact, sendContact, message }) {
  return (
    <section id="contact" className="section contact">
      <div data-aos="fade-up">
        <h2>Let’s collaborate</h2>
        <p className="lead">Send a quick brief and I will reply within 24 hours.</p>
        <div className="contact-card">
          <form onSubmit={sendContact} className="form">
            <div className="two">
              <label>
                Name
                <input value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} required />
              </label>
              <label>
                Email
                <input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} required />
              </label>
            </div>
            <label>
              Subject
              <input value={contact.subject} onChange={(e) => setContact({ ...contact, subject: e.target.value })} />
            </label>
            <label>
              Project details
              <textarea rows="4" value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} required />
            </label>
            <button type="submit">Send message</button>
            {message && <div className="alert">{message}</div>}
          </form>
        </div>
      </div>
      <div className="contact-aside" data-aos="fade-left">
        <h3>Availability</h3>
        <p>Open for freelance projects and long-term collaborations.</p>
        <div className="pill">48-72h delivery</div>
        <div className="pill">Remote worldwide</div>
      </div>
    </section>
  );
}
