import { BUSINESS, SERVICE_NAMES } from '../data/site';

/** yyyy-mm-dd for the visitor's local "today" (not UTC). */
export function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function maxDateISO(days = 180) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Normalises an Indian mobile number to its 10 digits, or returns null. */
export function normalizeIndianMobile(raw) {
  const digits = String(raw || '').replace(/[\s\-().]/g, '');
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return m ? m[1] : null;
}

export const EMPTY_FORM = {
  name: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  message: '',
};

export const MESSAGE_MAX = 300;

/** Returns an object of { field: message } – empty when the form is valid. */
export function validate(values) {
  const errors = {};
  const name = values.name.trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Your name looks too short.';
  else if (name.length > 60) errors.name = 'Please keep your name under 60 characters.';
  else if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u.test(name))
    errors.name = 'Please use letters only in your name.';

  if (!values.phone.trim()) errors.phone = 'Please enter your mobile number.';
  else if (!normalizeIndianMobile(values.phone))
    errors.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8 or 9).';

  if (!values.service) errors.service = 'Please choose a service.';
  else if (!SERVICE_NAMES.includes(values.service)) errors.service = 'Please choose a service from the list.';

  const today = todayISO();
  if (!values.date) errors.date = 'Please choose your preferred date.';
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) errors.date = 'Please enter a valid date.';
  else if (values.date < today) errors.date = 'Please choose today or a future date.';
  else if (values.date > maxDateISO()) errors.date = 'Please choose a date within the next six months.';

  if (!values.time) errors.time = 'Please choose your preferred time.';
  else if (!/^\d{2}:\d{2}$/.test(values.time)) errors.time = 'Please enter a valid time.';
  else if (values.date === today) {
    const now = new Date();
    const nowHM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    if (values.time <= nowHM) errors.time = 'That time has already passed – please pick a later time.';
  }

  if (values.message.length > MESSAGE_MAX)
    errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;

  return errors;
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
}

/** Builds the pre-filled, URL-encoded WhatsApp link for an appointment request. */
export function buildWhatsAppUrl(values) {
  const phone = normalizeIndianMobile(values.phone);
  const lines = [
    `Hello ${BUSINESS.name}!`,
    'I would like to request an appointment:',
    '',
    `Name: ${values.name.trim()}`,
    `Phone: +91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
    `Service: ${values.service}`,
    `Preferred date: ${formatDate(values.date)}`,
    `Preferred time: ${formatTime(values.time)}`,
  ];
  const note = values.message.trim();
  if (note) lines.push(`Message: ${note}`);
  lines.push('', 'Please let me know if this slot is available. Thank you!');
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function generalWhatsAppUrl() {
  const text = `Hello ${BUSINESS.name}! I would like to know more about your services.`;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
