export default function WorkGrid({ items }) {
  return (
    <section className="work-grid" data-aos="fade-up">
      {items.map((item, index) => (
        <article key={item.id} className="work-card" data-aos="zoom-in" data-aos-delay={index * 80}>
          <img src={item.image} alt={item.title} />
        </article>
      ))}
    </section>
  );
}
