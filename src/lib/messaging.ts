/**
 * Shared phone normalization & external messaging URL builders (WhatsApp, SMS, Email).
 * Never auto-sends messages; only constructs safe, validated deep links.
 */

/**
 * Normalizes a phone number into E.164-like international format (e.g., "+919876543210").
 * Returns null if the input is missing or not a valid phone number (8–15 digits).
 */
export function normalizePhone(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return null;

  // Handle leading 0 on 11-digit Indian mobile numbers (e.g. 09876543210 -> 9876543210)
  const stripped =
    digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;

  // Standard 10-digit Indian mobile number (starts with 6-9) -> +91
  if (stripped.length === 10 && /^[6-9]\d{9}$/.test(stripped)) {
    return `+91${stripped}`;
  }

  // 12-digit Indian number with country code 91
  if (stripped.length === 12 && stripped.startsWith("91") && /^[6-9]/.test(stripped.slice(2))) {
    return `+${stripped}`;
  }

  // General international E.164 range (8–15 digits)
  if (stripped.length >= 8 && stripped.length <= 15) {
    return `+${stripped}`;
  }

  return null;
}

/** Normalizes a buyer's name for case-insensitive, whitespace-trimmed comparison. */
export function normalizeName(raw: string | null | undefined): string {
  if (!raw) return "";
  return raw.trim().replace(/\s+/g, " ").toLowerCase();
}

/** Builds a `https://wa.me/<digits>?text=...` URL, or null if phone is invalid. */
export function buildWhatsAppUrl(
  phone: string | null | undefined,
  message?: string | null
): string | null {
  const normalized = normalizePhone(phone);
  if (!normalized) return null;
  const digits = normalized.replace(/\D/g, "");
  if (!message) return `https://wa.me/${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Builds an `sms:<e164>?&body=...` URL compatible across iOS/Android/desktop, or null if invalid. */
export function buildSmsUrl(
  phone: string | null | undefined,
  message: string
): string | null {
  const normalized = normalizePhone(phone);
  if (!normalized) return null;
  return `sms:${normalized}?&body=${encodeURIComponent(message)}`;
}

/** Builds a Gmail web compose URL, or null if email is invalid. */
export function buildGmailComposeUrl(
  email: string | null | undefined,
  subject: string | null | undefined,
  body: string
): string | null {
  if (!email || !email.includes("@")) return null;
  const cleanEmail = email.trim();
  const su = encodeURIComponent(subject?.trim() || "Property Update from EstateIQ");
  const encodedBody = encodeURIComponent(body);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cleanEmail)}&su=${su}&body=${encodedBody}`;
}
