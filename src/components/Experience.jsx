import portfolio from "../data/portfolio.json";

export default function Experience() {
  const { experience } = portfolio;

  return (
    <section className="story" id="experience">
      <div className="wrap story-grid">
        <div>
          <div className="section-kicker">{experience.kicker}</div>
          <h2>
            {experience.title[0]}
            <br />
            {experience.title[1]}
          </h2>
          <p className="story-lead">
            {experience.company} · {experience.location}
            <br />
            {experience.dates}
          </p>
        </div>
        <div className="steps" aria-label={experience.highlightsLabel}>
          {experience.highlights.map(({ title, description }, index) => (
            <div className="step" key={title}>
              <div className="step-index">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap resume-details">
        <div className="resume-detail">
          <div className="section-kicker">
            {experience.certifications.title}
          </div>
          <p>{experience.certifications.items.join(" · ")}</p>
        </div>
        <div className="resume-detail">
          <div className="section-kicker">{experience.education.title}</div>
          <p>
            {experience.education.degree} · {experience.education.institution} ·{" "}
            {experience.education.dates}
          </p>
        </div>
      </div>
    </section>
  );
}
