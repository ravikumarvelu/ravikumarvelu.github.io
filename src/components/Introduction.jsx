import portfolio from "../data/portfolio.json";
import ExternalLink from "./ExternalLink.jsx";

export default function Introduction() {
  const { identity, links, hero } = portfolio;
  const resumeUrl = import.meta.env.VITE_RESUME_URL;

  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">
            {identity.role} · {identity.location}
          </div>
          <h1>
            {identity.name}
            <br />
            <span className="accent">{identity.headline}</span>
          </h1>
          <p className="intro">{identity.summary}</p>
          <div className="hero-actions">
            <a className="button" href={links.email}>
              {hero.connectLabel} <span aria-hidden="true">↗</span>
            </a>
            {resumeUrl && (
              <ExternalLink className="button resume-button" href={resumeUrl}>
                {hero.resumeLabel}
              </ExternalLink>
            )}
            <ExternalLink className="text-link" href={links.github}>
              {hero.githubLabel}
            </ExternalLink>
            <ExternalLink className="text-link" href={links.linkedin}>
              {hero.linkedinLabel}
            </ExternalLink>
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label={hero.imageAlt}>
          <div className="hero-image" />
          <div className="image-caption">{hero.imageCaption}</div>
          <div className="terminal" aria-label={hero.terminalLabel}>
            <div className="terminal-top">
              <span>{hero.terminalTitle}</span>
              <span aria-hidden="true">● ● ●</span>
            </div>
            <div>
              <span className="prompt">&gt;</span> {hero.workflowLabel}
            </div>
            {hero.impact.map((item) => (
              <div key={item}>
                <span className="ok">✓</span> {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
