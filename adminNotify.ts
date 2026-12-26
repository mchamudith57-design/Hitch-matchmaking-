import { CustomerIntakeLog } from '../types';

export function normalizeSriLankaPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('94')) return digits;
  if (digits.startsWith('0')) return `94${digits.slice(1)}`;
  return `94${digits}`;
}

export function formatIntakeSummary(log: CustomerIntakeLog): string {
  const lines = [
    `Hitch New ${log.eventType === 'signup' ? 'Sign Up' : 'Sign In'}`,
    `Name: ${log.fullName}`,
    log.email ? `Email: ${log.email}` : null,
    log.phone ? `Phone: ${log.phone}` : null,
    `Method: ${log.authMethod}`,
    log.intention ? `Intention: ${log.intention}` : null,
    log.createdBy ? `Created By: ${log.createdBy}` : null,
    log.city ? `City / Diaspora: ${log.city}` : null,
    log.culture ? `Faith & Culture: ${log.culture}` : null,
    typeof log.porondamOptIn === 'boolean'
      ? `Porondam Opt-in: ${log.porondamOptIn ? 'Yes (Private)' : 'No'}`
      : null,
    `Time: ${log.timestamp}`,
    `Locale: ${log.locale}`,
    '(Password/OTP intentionally excluded for security.)',
  ].filter(Boolean);
  return lines.join('\n');
}

export function buildWhatsAppUrl(adminPhone: string, log: CustomerIntakeLog): string {
  const normalized = normalizeSriLankaPhone(adminPhone);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(formatIntakeSummary(log))}`;
}

export function buildSmsUrl(adminPhone: string, log: CustomerIntakeLog): string {
  const normalized = normalizeSriLankaPhone(adminPhone);
  return `sms:+${normalized}?body=${encodeURIComponent(formatIntakeSummary(log))}`;
}
