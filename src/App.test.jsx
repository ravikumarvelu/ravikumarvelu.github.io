import { render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import App from "./App.jsx";
import Contact from "./components/Contact.jsx";
import Experience from "./components/Experience.jsx";
import Expertise from "./components/Expertise.jsx";
import ExternalLink from "./components/ExternalLink.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Introduction from "./components/Introduction.jsx";
import Projects from "./components/Projects.jsx";
import { renderStaticFallback } from "./components/StaticFallback.jsx";
import { renderDocumentMetadata } from "./components/documentMetadata.jsx";
import portfolio from "./data/portfolio.json";

describe("ExternalLink", () => {
  it("opens external links safely in a new tab", () => {
    render(<ExternalLink href="https://example.com">Example</ExternalLink>);

    const link = screen.getByRole("link", { name: "Example" });
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
  });
});

describe("Header", () => {
  it("renders identity and section navigation", () => {
    render(<Header />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Main navigation" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: `${portfolio.identity.name} home` }),
    ).toHaveAttribute("href", "#home");
    expect(
      screen.getByRole("link", { name: portfolio.navigation.expertise }),
    ).toHaveAttribute("href", "#focus");
    expect(
      screen.getByRole("link", { name: portfolio.navigation.experience }),
    ).toHaveAttribute("href", "#experience");
    expect(
      screen.getByRole("link", { name: portfolio.navigation.projects }),
    ).toHaveAttribute("href", "#projects");
    expect(
      screen.getByRole("link", { name: portfolio.navigation.contact }),
    ).toHaveAttribute("href", "#contact");
  });
});

describe("Introduction", () => {
  it("renders the profile summary, external links, and impact metrics", () => {
    vi.stubEnv(
      "VITE_RESUME_URL",
      "https://drive.google.com/file/d/example/view?usp=sharing",
    );
    render(<Introduction />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      portfolio.identity.name,
    );
    expect(screen.getByText(portfolio.identity.summary)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Let’s connect/ })).toHaveAttribute(
      "href",
      portfolio.links.email,
    );
    const resumeLink = screen.getByRole("link", {
      name: portfolio.hero.resumeLabel,
    });
    expect(resumeLink).toHaveAttribute(
      "href",
      "https://drive.google.com/file/d/example/view?usp=sharing",
    );
    expect(resumeLink).toHaveAttribute("target", "_blank");
    expect(resumeLink).toHaveAttribute("rel", "noreferrer");
    expect(resumeLink).not.toHaveAttribute("download");

    const visual = screen.getByRole("img", {
      name: portfolio.hero.imageAlt,
    });
    expect(
      within(visual).getByText(portfolio.hero.imageCaption),
    ).toBeInTheDocument();
    portfolio.hero.impact.forEach((metric) => {
      expect(within(visual).getByText(metric)).toBeInTheDocument();
    });
  });

  it("omits the resume action when no URL is configured", () => {
    vi.stubEnv("VITE_RESUME_URL", "");
    render(<Introduction />);

    expect(
      screen.queryByRole("link", { name: portfolio.hero.resumeLabel }),
    ).not.toBeInTheDocument();
  });
});

describe("Expertise", () => {
  it("renders every expertise title and description", () => {
    render(<Expertise />);

    portfolio.expertise.areas.forEach(({ title, description }) => {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
      expect(screen.getByText(description)).toBeInTheDocument();
    });
    portfolio.expertise.skills.forEach((skill) => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });
  });
});

describe("Experience", () => {
  it("renders highlights, certifications, and education", () => {
    render(<Experience />);

    portfolio.experience.highlights.forEach(
      ({ title, description, projectCount }) => {
        expect(
          screen.getByRole("heading", { name: title }),
        ).toBeInTheDocument();
        const renderedDescription = projectCount
          ? description.replace("{projectCount}", projectCount)
          : description;
        expect(screen.getByText(renderedDescription)).toBeInTheDocument();
      },
    );

    const certificationText = screen.getByText(
      portfolio.certifications.items.join(" · "),
    );
    expect(certificationText).toBeInTheDocument();

    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === "P" &&
          element.textContent.includes(portfolio.education.degree) &&
          element.textContent.includes(portfolio.education.institution) &&
          element.textContent.includes(portfolio.education.dates),
      ),
    ).toBeInTheDocument();
  });
});

describe("Projects", () => {
  it("renders numbered case studies with details, tags, and accessible diagrams", () => {
    render(<Projects />);

    expect(
      screen.getByRole("region", { name: "Selected projects." }),
    ).toBeInTheDocument();
    portfolio.projects.items.forEach(
      ({ title, approach, tags, image, imageAlt }) => {
        expect(
          screen.getByRole("heading", { name: title }),
        ).toBeInTheDocument();
        expect(screen.getByText(approach)).toBeInTheDocument();
        tags.forEach((tag) => {
          expect(screen.getAllByText(tag).length).toBeGreaterThan(0);
        });
        const diagram = screen.getByRole("img", { name: imageAlt });
        expect(diagram).toHaveAttribute("src", image);
        expect(diagram).toHaveAttribute("loading", "lazy");
      },
    );
    expect(screen.getAllByText("TODO: Add problem detail.")).toHaveLength(
      portfolio.projects.items.filter(({ problem }) => problem === null).length,
    );
    expect(screen.getAllByText("TODO: Add result detail.")).toHaveLength(
      portfolio.projects.items.filter(({ result }) => result === null).length,
    );
  });
});

describe("Crawlable fallback", () => {
  it("includes the main portfolio content and sharing metadata without JavaScript", () => {
    const html = readFileSync("index.html", "utf8");
    const fallback = renderStaticFallback("https://example.com/resume.pdf");
    const metadata = renderDocumentMetadata();

    expect(html).toContain('<meta charset="utf-8" />');
    expect(html).not.toContain("<title>");
    expect(html).not.toContain('name="viewport"');
    expect(html).toContain('<div id="root"></div>');
    expect(html).not.toContain("<noscript>");
    expect(metadata).toContain(`<title>${portfolio.metadata.title}</title>`);
    expect(metadata).toContain(
      '<link rel="preconnect" href="https://images.unsplash.com" />',
    );
    expect(metadata).toContain(
      `<link rel="canonical" href="${portfolio.metadata.canonicalUrl}" />`,
    );
    expect(metadata).toContain(
      `<meta property="og:type" content="${portfolio.metadata.openGraph.type}" />`,
    );
    expect(metadata).toContain(
      `<meta name="twitter:card" content="${portfolio.metadata.twitter.card}" />`,
    );
    expect(fallback).toContain(portfolio.identity.summary);
    expect(fallback).toContain(portfolio.contact.description);
    expect(fallback).toContain(portfolio.certifications.items[1]);
    expect(fallback).toContain(portfolio.education.institution);
    expect(fallback).toContain(portfolio.projects.items[0].imageAlt);
    expect(fallback).toContain(
      'href="https://example.com/resume.pdf" target="_blank"',
    );
  });
});

describe("Contact", () => {
  it("renders the contact copy and email action", () => {
    render(<Contact />);

    expect(
      screen.getByRole("heading", { name: portfolio.contact.heading }),
    ).toBeInTheDocument();
    expect(screen.getByText(portfolio.contact.description)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Email Ravi/ })).toHaveAttribute(
      "href",
      portfolio.links.email,
    );
  });
});

describe("Footer", () => {
  it("renders the copyright name and social links", () => {
    render(<Footer />);

    expect(
      screen.getByText(new RegExp(portfolio.footer.name)),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: portfolio.footer.linkedinLabel }),
    ).toHaveAttribute("href", portfolio.links.linkedin);
    expect(
      screen.getByRole("link", { name: portfolio.footer.githubLabel }),
    ).toHaveAttribute("href", portfolio.links.github);
  });
});

describe("App", () => {
  it("composes all main page sections", () => {
    render(<App />);

    expect(document.querySelector("#home")).toBeInTheDocument();
    expect(document.querySelector("#focus")).toBeInTheDocument();
    expect(document.querySelector("#experience")).toBeInTheDocument();
    expect(document.querySelector("#projects")).toBeInTheDocument();
    expect(document.querySelector("#contact")).toBeInTheDocument();
    expect(document.querySelector("footer")).toBeInTheDocument();
  });
});
