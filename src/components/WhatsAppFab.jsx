import { m } from 'framer-motion';
import Icon from './Icon';
import { generalWhatsAppUrl } from '../lib/booking';
import { EASE } from './Reveal';

export default function WhatsAppFab() {
  return (
    <m.a
      className="fab"
      href={generalWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 1.4, ease: EASE }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="fab__ring" aria-hidden="true" />
      <Icon name="chat" size={28} />
    </m.a>
  );
}
