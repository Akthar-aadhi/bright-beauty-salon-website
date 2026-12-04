import SectionHeading from './SectionHeading';
import { ImageReveal, Reveal, RevealGroup, RevealItem } from './Reveal';
import logoPanel from '../assets/images/logo-panel.webp';

const STATS = [
  { value: '500+', label: 'Happy Client Reviews' },
  { value: '100%', label: 'Precision Grooming' },
  { value: '7 Days', label: 'Open Every Week' },
];

export default function About() {
  return (
    <section className="section section--low" id="about" aria-labelledby="about-title">
      <div className="container about">
        <div className="about__media">
          <div className="about__frame img-shadow">
            <ImageReveal className="about__image">
              <img
                src={logoPanel}
                alt="Bright & Beauty Saloon & Spa gold monogram logo"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </ImageReveal>
          </div>
          <Reveal className="stamp" aria-hidden="true" delay={0.3} y={10}>
            <span className="stamp__top">Est. Local</span>
            <span className="stamp__main">Heritage</span>
            <span className="stamp__bottom">Arakkonam</span>
          </Reveal>
        </div>

        <div className="about__copy">
          <SectionHeading
            align="left"
            eyebrow="The Atelier Heritage"
            lines="left"
            id="about-title"
            title={
              <>
                More Than a Haircut.
                <br />
                <span className="accent accent--secondary">A Legacy of Trust.</span>
              </>
            }
          />
          <RevealGroup className="about__text" stagger={0.12} delay={0.1}>
            <RevealItem as="p">
              Rooted in Arakkonam, Bright &amp; Beauty Salon has been proudly serving clients for years. Built on the
              tenets of unwavering trust, dedication, and microscopic attention to detail, we have developed deep,
              generational bonds with our local community.
            </RevealItem>
            <RevealItem as="p">
              Every patron who takes our chair deserves personalized, quiet hospitality, master-tier styling, and a
              restorative grooming ritual that leaves them grounded, confident, and distinctively tailored.
            </RevealItem>
          </RevealGroup>
          <RevealGroup className="stats" stagger={0.12} delay={0.2}>
            {STATS.map((s) => (
              <RevealItem className="stats__item" key={s.label}>
                <span className="stats__value">{s.value}</span>
                <span className="stats__label">{s.label}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
