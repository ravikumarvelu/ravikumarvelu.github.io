import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App.jsx";
import Contact from "./components/Contact.jsx";
import Experience from "./components/Experience.jsx";
import Expertise from "./components/Expertise.jsx";
import ExternalLink from "./components/ExternalLink.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Introduction from "./components/Introduction.jsx";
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
      screen.getByRole("link", { name: portfolio.navigation.contact }),
    ).toHaveAttribute("href", "#contact");
  });
});

describe("Introduction", () => {
  it("renders the profile summary, external links, and impact metrics", () => {
    render(<Introduction />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      portfolio.identity.name,
    );
    expect(screen.getByText(portfolio.identity.summary)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Let’s connect/ })).toHaveAttribute(
      "href",
      portfolio.links.email,
    );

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
});

describe("Expertise", () => {
  it("renders every expertise title and description", () => {
    render(<Expertise />);

    portfolio.expertise.areas.forEach(({ title, description }) => {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
      expect(screen.getByText(description)).toBeInTheDocument();
    });
  });
});

describe("Experience", () => {
  it("renders highlights, certifications, and education", () => {
    render(<Experience />);

    portfolio.experience.highlights.forEach(({ title, description }) => {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
      expect(screen.getByText(description)).toBeInTheDocument();
    });

    const certificationText = screen.getByText(
      portfolio.experience.certifications.items.join(" · "),
    );
    expect(certificationText).toBeInTheDocument();

    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === "P" &&
          element.textContent.includes(portfolio.experience.education.degree) &&
          element.textContent.includes(
            portfolio.experience.education.institution,
          ) &&
          element.textContent.includes(portfolio.experience.education.dates),
      ),
    ).toBeInTheDocument();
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
    expect(document.querySelector("#contact")).toBeInTheDocument();
    expect(document.querySelector("footer")).toBeInTheDocument();
  });
});
