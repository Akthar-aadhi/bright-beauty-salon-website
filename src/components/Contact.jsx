import SectionHeading from './SectionHeading';
import Icon from './Icon';
import { Reveal, RevealGroup, RevealItem } from './Reveal';
import { BUSINESS } from '../data/site';

/** Decorative location card (no third-party map embed – keeps the page fast and private). */
function MapCard() {
  return (
    <div className="map">
      <svg className="map__art" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="600" height="420" fill="#f3ede1" />
        <g fill="#ebe3d2">
          <rect x="30" y="30" width="150" height="90" rx="6" />
          <rect x="210" y="30" width="110" height="90" rx="6" />
          <rect x="350" y="30" width="220" height="60" rx="6" />
          <rect x="30" y="150" width="90" height="110" rx="6" />
          <rect x="150" y="150" width="170" height="110" rx="6" />
          <rect x="350" y="120" width="100" height="140" rx="6" />
          <rect x="480" y="120" width="90" height="140" rx="6" />
          <rect x="30" y="290" width="200" height="100" rx="6" />
          <rect x="260" y="290" width="130" height="100" rx="6" />
          <rect x="420" y="290" width="150" height="100" rx="6" />
        </g>
        <g stroke="#fff" strokeWidth="14" strokeLinecap="round" fill="none">
          <path d="M0 135H600" />
          <path d="M335 0V420" />
          <path d="M0 275H600" />
        </g>
        <g stroke="#d9c7a3" strokeWidth="3" strokeDasharray="10 12" fill="none">
          <path d="M0 135H600" />
          <path d="M335 0V420" />
          <path d="M0 275H600" />
        </g>
        <path d="M0 400C140 340 200 220 335 205S520 120 600 60" stroke="#e1d2b3" strokeWidth="10" fill="none" strokeLinecap="round" />
      </svg>
      <div className="map__badge">
        <p className="map__badge-title">Bright &amp; Beauty Salon</p>
        <p className="map__badge-sub">Nehru Ji Nagar • Arakkonam</p>
      </div>
      <div className="map__pin" aria-hidden="true">
        <span className="map__pulse" />
        <Icon name="pin" size={34} filled strokeWidth={1.2} />
      </div>
      <a className="map__open" href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
        <span>Open in Google Maps</span>
        <Icon name="external" size={16} />
      </a>
    </div>
  );
}

export default function Contact() {
  return (
    <section className="section section--low" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading eyebrow="Sanctuary Location" title="Find Us in Arakkonam" id="contact-title" />

        <div className="find">
          <Reveal className="find__card img-shadow">
            <div>
              <div className="find__top">
                <span className="find__name">Bright &amp; Beauty Salon</span>
                <span className="badge">
                  <span className="badge__dot" aria-hidden="true" />
                  Open All 7 Days
                </span>
              </div>
              <RevealGroup as="dl" className="find__list" stagger={0.08} delay={0.1}>
                <RevealItem>
                  <dt>Physical Address</dt>
                  <dd>{BUSINESS.address}</dd>
                </RevealItem>
                <RevealItem>
                  <dt>Inquiries &amp; Chair Booking</dt>
                  <dd>
                    <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
                  </dd>
                </RevealItem>
                <RevealItem>
                  <dt>Instagram Portfolio</dt>
                  <dd>
                    <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">
                      {BUSINESS.instagramHandle}
                    </a>
                  </dd>
                </RevealItem>
                <RevealItem>
                  <dt>Weekly Schedule</dt>
                  <dd>Open all seven days</dd>
                </RevealItem>
              </RevealGroup>
            </div>
            <div className="find__cta">
              <a className="btn btn--dark btn--block" href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
                <Icon name="directions" size={18} />
                <span>Get Google Maps Directions</span>
              </a>
            </div>
          </Reveal>

          <Reveal className="find__map img-shadow" delay={0.12}>
            <MapCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
