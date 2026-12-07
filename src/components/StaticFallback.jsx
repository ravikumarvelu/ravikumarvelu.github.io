import portfolio from "../data/portfolio.json";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderProjectDetail(label, value) {
  const content =
    value === null
      ? `<!-- TODO: add detail --><p>TODO: Add ${label.toLowerCase()} detail.</p>`
      : `<p>${escapeHtml(value)}</p>`;

  return `<h4>${escapeHtml(label)}</h4>${content}`;
}

export function renderStaticFallback(resumeUrl) {
  const {
    identity,
    links,
    navigation,
    hero,
    expertise,
    experience,
    certifications,
    education,
    projects,
    contact,
    footer,
  } = portfolio;

  const resumeLink = resumeUrl
    ? `<a href="${escapeHtml(resumeUrl)}" target="_blank" rel="noreferrer">${escapeHtml(hero.resumeLabel)}</a>`
    : "";
  const highlights = experience.highlights
    .map(({ title, description, projectCount }, index) => {
      const renderedDescription =
        projectCount === undefined
          ? description
          : description.replace("{projectCount}", String(projectCount));

      return `<li><span>${String(index + 1).padStart(2, "0")}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(renderedDescription)}</p></li>`;
    })
    .join("");
  const expertiseAreas = expertise.areas
    .map(
      ({ title, description }, index) =>
        `<li><span>${String(index + 1).padStart(2, "0")}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(description)}</p></li>`,
    )
    .join("");
  const skills = expertise.skills
    .map((skill) => `<li>${escapeHtml(skill)}</li>`)
    .join("");
  const projectCards = projects.items
    .map(
      ({ title, problem, approach, result, tags, image, imageAlt }, index) => `
        <article>
          <span>${String(index + 1).padStart(2, "0")}</span>
          <h3>${escapeHtml(title)}</h3>
          ${renderProjectDetail("Problem", problem)}
          ${renderProjectDetail("Approach", approach)}
          ${renderProjectDetail("Result", result)}
          <h4>Tech</h4>
          <ul>${tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
          <figure><img src="${escapeHtml(image)}" alt="${escapeHtml(imageAlt)}" loading="lazy" decoding="async" /></figure>
        </article>`,
    )
    .join("");

  return `
    <header>
      <p>${escapeHtml(identity.portfolioLabel)} · ${escapeHtml(navigation.topics)}</p>
      <nav aria-label="Main navigation">
        <a href="#home">${escapeHtml(identity.name)} home</a>
        <a href="#focus">${escapeHtml(navigation.expertise)}</a>
        <a href="#experience">${escapeHtml(navigation.experience)}</a>
        <a href="#projects">${escapeHtml(navigation.projects)}</a>
        <a href="#contact">${escapeHtml(navigation.contact)}</a>
      </nav>
    </header>
    <main>
      <section id="home">
        <p>${escapeHtml(identity.role)} · ${escapeHtml(identity.location)}</p>
        <h1>${escapeHtml(identity.name)}<br />${escapeHtml(identity.headline)}</h1>
        <p>${escapeHtml(identity.summary)}</p>
        <p>
          <a href="${escapeHtml(links.email)}">${escapeHtml(hero.connectLabel)}</a>
          ${resumeLink}
          <a href="${escapeHtml(links.github)}" target="_blank" rel="noreferrer">${escapeHtml(hero.githubLabel)}</a>
          <a href="${escapeHtml(links.linkedin)}" target="_blank" rel="noreferrer">${escapeHtml(hero.linkedinLabel)}</a>
        </p>
        <p>${escapeHtml(hero.imageAlt)}</p>
        <p>${escapeHtml(hero.imageCaption)}</p>
        <p>${escapeHtml(hero.terminalLabel)} · ${escapeHtml(hero.terminalTitle)}</p>
        <p>&gt; ${escapeHtml(hero.workflowLabel)}</p>
        <ul>${hero.impact.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section id="focus">
        <p>${escapeHtml(expertise.kicker)}</p>
        <h2>${escapeHtml(expertise.heading.join(" "))}</h2>
        <p>${escapeHtml(expertise.description)}</p>
        <ul>${expertiseAreas}</ul>
        <h3>Skills</h3>
        <ul>${skills}</ul>
      </section>
      <section id="experience">
        <p>${escapeHtml(experience.kicker)}</p>
        <h2>${escapeHtml(experience.title.join(" "))}</h2>
        <p>${escapeHtml(experience.company)} · ${escapeHtml(experience.location)}<br />${escapeHtml(experience.dates)}</p>
        <ol aria-label="${escapeHtml(experience.highlightsLabel)}">${highlights}</ol>
        <h3>${escapeHtml(certifications.title)}</h3>
        <ul>${certifications.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        <h3>${escapeHtml(education.title)}</h3>
        <p>${escapeHtml(education.degree)} · ${escapeHtml(education.institution)} · ${escapeHtml(education.dates)}</p>
      </section>
      <section id="projects">
        <p>${escapeHtml(projects.kicker)}</p>
        <h2>Selected projects.</h2>
        ${projectCards}
      </section>
      <section id="contact">
        <p>${escapeHtml(contact.kicker)}</p>
        <h2>${escapeHtml(contact.heading)}</h2>
        <p>${escapeHtml(contact.description)}</p>
        <a href="${escapeHtml(links.email)}">${escapeHtml(contact.buttonLabel)}</a>
      </section>
    </main>
    <footer>
      <p>© ${new Date().getFullYear()} ${escapeHtml(footer.name)}</p>
      <a href="${escapeHtml(links.linkedin)}">${escapeHtml(footer.linkedinLabel)}</a>
      <a href="${escapeHtml(links.github)}">${escapeHtml(footer.githubLabel)}</a>
    </footer>`;
}
