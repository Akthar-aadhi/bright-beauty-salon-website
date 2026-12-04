import { RevealGroup, RevealItem } from './Reveal';

/** Eyebrow + H2 (+ optional lead) used by most sections. align = 'center' | 'left'. */
export default function SectionHeading({ eyebrow, title, lead, align = 'center', id, lines = 'both' }) {
  return (
    <RevealGroup className={`section-heading section-heading--${align}`} stagger={0.12}>
      <RevealItem className="eyebrow">
        {lines !== 'none' && <span className="eyebrow__line" aria-hidden="true" />}
        <span>{eyebrow}</span>
        {lines === 'both' && <span className="eyebrow__line" aria-hidden="true" />}
      </RevealItem>
      <RevealItem as="h2" className="h2" id={id}>
        {title}
      </RevealItem>
      {lead && (
        <RevealItem as="p" className="section-heading__lead">
          {lead}
        </RevealItem>
      )}
    </RevealGroup>
  );
}
