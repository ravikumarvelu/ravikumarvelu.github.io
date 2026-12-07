import portfolio from "../data/portfolio.json";

export default function Experience() {
  const { experience, certifications, education } = portfolio;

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
          {experience.highlights.map(
            ({ title, description, projectCount }, index) => (
              <div className="step" key={title}>
                <div className="step-index">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>
                    {projectCount
                      ? description.replace("{projectCount}", projectCount)
                      : description}
                  </p>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
      <div className="wrap resume-details">
        <div className="resume-detail">
          <h3 className="section-kicker resume-detail-title">
            {certifications.title}
          </h3>
          <p>{certifications.items.join(" · ")}</p>
        </div>
        <div className="resume-detail">
          <h3 className="section-kicker resume-detail-title">
            {education.title}
          </h3>
          <p>
            {education.degree} · {education.institution} · {education.dates}
          </p>
        </div>
      </div>
    </section>
  );
}
