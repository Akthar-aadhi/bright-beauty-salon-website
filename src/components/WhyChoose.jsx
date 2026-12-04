import SectionHeading from './SectionHeading';
import Icon from './Icon';
import { RevealGroup, RevealItem } from './Reveal';
import { PILLARS } from '../data/site';

export default function WhyChoose() {
  return (
    <section className="section section--low" id="why" aria-labelledby="why-title">
      <div className="container">
        <SectionHeading eyebrow="The Core Pillars" title="Trust Built Over Time." id="why-title" />
        <RevealGroup as="ul" className="pillars" stagger={0.1}>
          {PILLARS.map((p, i) => (
            <RevealItem as="li" className="pillar" key={p.title}>
              <span className="pillar__icon">
                <Icon name={p.icon} size={24} />
              </span>
              <span className="pillar__num">0{i + 1} / Pillar</span>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__text">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
