import portfolio from "../data/portfolio.json";

export default function Contact() {
  const { contact, links } = portfolio;

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-inner">
        <div>
          <div className="section-kicker">{contact.kicker}</div>
          <h2>{contact.heading}</h2>
          <p>{contact.description}</p>
        </div>
        <a className="button" href={links.email}>
          {contact.buttonLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
