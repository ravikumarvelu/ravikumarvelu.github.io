import portfolio from "../data/portfolio.json";

export default function Expertise() {
  const { expertise } = portfolio;

  return (
    <section className="focus" id="focus">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <div className="section-kicker">{expertise.kicker}</div>
            <h2>
              {expertise.heading[0]}
              <br />
              {expertise.heading[1]}
            </h2>
          </div>
          <p>{expertise.description}</p>
        </div>
        <div className="focus-grid">
          {expertise.areas.map(({ title, description }, index) => (
            <article className="focus-item" key={title}>
              <div className="focus-number">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="skills">
          <h3>Skills</h3>
          <ul className="tag-list" aria-label="Skills">
            {expertise.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
