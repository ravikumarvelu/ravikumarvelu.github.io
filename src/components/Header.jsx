import portfolio from "../data/portfolio.json";

export default function Header() {
  const { identity, navigation } = portfolio;

  return (
    <>
      <div className="topline">
        <div className="wrap">
          <span>{identity.portfolioLabel}</span>
          <span>{navigation.topics}</span>
        </div>
      </div>
      <header>
        <nav className="nav wrap" aria-label="Main navigation">
          <a
            className="wordmark"
            href="#home"
            aria-label={`${identity.name} home`}
          >
            {identity.name}
            <span>.</span>
          </a>
          <div className="nav-links">
            <a href="#focus">{navigation.expertise}</a>
            <a href="#experience">{navigation.experience}</a>
            <a href="#projects">{navigation.projects}</a>
            <a className="contact-link" href="#contact">
              {navigation.contact}
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
