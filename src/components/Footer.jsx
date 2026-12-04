import Icon from './Icon';
import { Reveal } from './Reveal';
import { BUSINESS, NAV_LINKS, SERVICES } from '../data/site';
import logo from '../assets/images/logo-sm.webp';

export default function Footer({ onSelectService }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <Reveal className="footer__grid" y={16}>
          <div className="footer__brand">
            <div className="footer__logo">
              <img src={logo} alt="Bright & Beauty Saloon & Spa logo" width="160" height="95" loading="lazy" decoding="async" />
            </div>
            <p>
              An artisanal luxury men's salon in Arakkonam, dedicated to bespoke hair couture, traditional wet shaving
              rituals, and holistic restorative grooming.
            </p>
            <span className="footer__kicker">Arakkonam Flagship Atelier</span>
          </div>

          <nav className="footer__col" aria-label="Services">
            <h2 className="footer__heading">Atelier Services</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.name}>
                  <a href="#booking" onClick={() => onSelectService(s.name)}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Footer">
            <h2 className="footer__heading">Navigation</h2>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>{l.label}</a>
                </li>
              ))}
              <li>
                <a href="#booking">Book Appointment</a>
              </li>
            </ul>
          </nav>

          <address className="footer__col footer__address">
            <h2 className="footer__heading">Arakkonam Sanctuary</h2>
            <p>
              <Icon name="pin" size={18} />
              <span>{BUSINESS.address}</span>
            </p>
            <p>
              <Icon name="phone" size={18} />
              <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
            </p>
            <p>
              <Icon name="instagram" size={18} />
              <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">
                {BUSINESS.instagramHandle}
              </a>
            </p>
            <p>
              <Icon name="clock" size={18} />
              <span>Open all seven days</span>
            </p>
            <div className="footer__social">
              <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Bright & Beauty on Instagram">
                <Icon name="instagram" size={20} />
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Bright & Beauty on WhatsApp"
              >
                <Icon name="chat" size={20} />
              </a>
              <a href={`tel:${BUSINESS.phoneTel}`} aria-label="Call Bright & Beauty">
                <Icon name="phone" size={20} />
              </a>
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Bright & Beauty on Google Maps">
                <Icon name="pin" size={20} />
              </a>
            </div>
          </address>
        </Reveal>

        <div className="footer__bottom">
          <p>
            © {year} {BUSINESS.name}. All rights reserved. Arakkonam, Tamil Nadu.
          </p>
          <div>
            <a href="#booking">Book Chair</a>
            <span>Artisanal Male Grooming</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
