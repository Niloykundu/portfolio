export default function WorkHero({ data, filters }) {
  return (
    <section className="work-hero">
      <div className="work-hero-copy" data-aos="fade-up">
        <p className="eyebrow">{data.eyebrow}</p>
        <h1>
          {data.title}
          <br />
          <span>{data.titleAccent}</span>
        </h1>
        <p className="lead">{data.description}</p>
      </div>
      <div className="work-hero-filters" data-aos="fade-left">
        <div className="filter-card">
          {filters.map((filter, index) => (
            <button
              key={filter}
              type="button"
              className={`filter-pill${index === 0 ? " active" : ""}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
