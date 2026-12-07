import portfolio from "../data/portfolio.json";
import ExternalLink from "./ExternalLink.jsx";

export default function Footer() {
  const { footer, links } = portfolio;

  return (
    <footer>
      <div className="wrap footer-inner">
        <span>
          © {new Date().getFullYear()} {footer.name}
        </span>
        <div className="footer-links">
          <ExternalLink href={links.linkedin}>
            {footer.linkedinLabel}
          </ExternalLink>
          <ExternalLink href={links.github}>{footer.githubLabel}</ExternalLink>
        </div>
      </div>
    </footer>
  );
}
