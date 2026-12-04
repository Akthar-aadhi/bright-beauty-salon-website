import SectionHeading from './SectionHeading';
import Icon, { Stars } from './Icon';
import { Reveal, RevealGroup, RevealItem } from './Reveal';
import { BUSINESS, REVIEWS } from '../data/site';

export default function Reviews() {
  return (
    <section className="section section--low" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHeading
          eyebrow="Google Verified Voices"
          title="Trusted by Our Customers."
          id="reviews-title"
          lead="Real experiences from our local community. Over 500+ verified Google Reviews."
        />

        <RevealGroup as="ul" className="reviews" stagger={0.14}>
          {REVIEWS.map((r) => (
            <RevealItem as="li" className="review" key={r.name}>
              <figure className="review__body">
                <Stars size={18} />
                <blockquote lang={r.lang} className="review__quote">
                  <p>{r.text}</p>
                </blockquote>
              </figure>
              <div className="review__foot">
                <div>
                  <p className="review__name">{r.name}</p>
                  <p className="review__source">Verified Google Review</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="reviews__cta">
          <a
            className="btn btn--light"
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Read all Google Reviews (opens Google Maps in a new tab)"
          >
            <span>Read All Google Reviews</span>
            <Icon name="external" size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
