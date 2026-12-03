import { education, navLinks, personal } from "../data/portfolio";

export default function Footer() {
  const { github, linkedin, instagram } = personal.socials;

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#home" className="footer-name">
            {personal.name}
          </a>
          <p>{personal.role}</p>
          <p className="footer-small">{personal.intro}</p>
        </div>

        <div>
          <h4>Pages</h4>
          <ul className="footer-list">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="footer-list">
            <li>
              <a href={`mailto:${personal.email}`}>{personal.email}</a>
            </li>
            <li>
              <a href={`tel:${personal.phone.replace(/\s/g, "")}`}>{personal.phone}</a>
            </li>
            <li>
              <a href={`https://wa.me/${personal.whatsapp}`} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
            <li>{personal.location}</li>
          </ul>
        </div>

        <div>
          <h4>Elsewhere</h4>
          <ul className="footer-list">
            <li>
              <a href={github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                Instagram ↗
              </a>
            </li>
          </ul>
          <h4 className="footer-edu-title">Education</h4>
          <p className="footer-small">
            {education.degree}, {education.school} ({education.period}, {education.score})
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {personal.name}
        </p>
        <p>Built with React and Vite</p>
      </div>
    </footer>
  );
}
