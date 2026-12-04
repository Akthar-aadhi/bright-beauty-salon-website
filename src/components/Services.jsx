import SectionHeading from './SectionHeading';
import Icon from './Icon';
import { Reveal, RevealGroup, RevealItem } from './Reveal';
import { SERVICES } from '../data/site';

export default function Services({ onSelectService }) {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          eyebrow="Menu of Mastery"
          title="Our Grooming Services"
          id="services-title"
          lead="Precision, personality and style in every detail."
        />

        <RevealGroup as="ul" className="services" stagger={0.1}>
          {SERVICES.map((s) => (
            <RevealItem as="li" className="service" key={s.name}>
              <a
                href="#booking"
                className="service__link"
                onClick={() => onSelectService(s.name)}
                aria-label={`Book ${s.name}`}
              >
                <span className="service__ring img-shadow">
                  <span className="service__photo">
                    <img
                      src={s.image}
                      alt={s.alt}
                      width="176"
                      height="176"
                      loading="lazy"
                      decoding="async"
                      style={s.position ? { objectPosition: `center ${s.position}` } : undefined}
                    />
                    <span className="service__veil" aria-hidden="true">
                      <Icon name="calendar" size={26} />
                    </span>
                  </span>
                </span>
                <h3 className="service__name">{s.name}</h3>
                <span className="service__rule" aria-hidden="true" />
                <span className="service__tagline">{s.tagline}</span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="services__more">
          <a href="#booking" className="link-arrow">
            <span>Schedule A Custom Treatment Consultation</span>
            <Icon name="arrowRight" size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
