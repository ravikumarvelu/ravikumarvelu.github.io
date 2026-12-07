import portfolio from "../data/portfolio.json";

export default function Projects() {
  const { projects } = portfolio;

  return (
    <section
      className="projects"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="wrap">
        <div className="section-heading">
          <div>
            <div className="section-kicker">{projects.kicker}</div>
            <h2 id="projects-heading">Selected projects.</h2>
          </div>
        </div>
        <div className="project-grid">
          {projects.items.map(
            (
              { title, problem, approach, result, tags, image, imageAlt },
              index,
            ) => (
              <article className="project-card" key={title}>
                <div className="focus-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3>{title}</h3>
                <dl className="project-details">
                  <div>
                    <dt>Problem</dt>
                    <dd>
                      {problem ?? (
                        <>
                          {/* TODO: add detail */}
                          TODO: Add problem detail.
                        </>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>Approach</dt>
                    <dd>{approach}</dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>
                      {result ?? (
                        <>
                          {/* TODO: add detail */}
                          TODO: Add result detail.
                        </>
                      )}
                    </dd>
                  </div>
                </dl>
                <div className="project-tags">
                  <h4>Tech</h4>
                  <ul className="tag-list">
                    {tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <figure className="project-image">
                  <img
                    src={image}
                    alt={imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
