import type {
  BudgetRangeOption,
  ContactFormPayload,
  ContactValidationResult,
  ServiceInterestOption,
} from '@/types';

export const ALLOWED_SERVICE_INTERESTS: readonly ServiceInterestOption[] = [
  'Website Development',
  'Website Customization',
  'Deployment & Hosting',
  'Ongoing Maintenance',
  'Website Optimization',
  'General Inquiry',
] as const;

export const ALLOWED_BUDGET_RANGES: readonly BudgetRangeOption[] = [
  'Not sure yet',
  'Under $2,500',
  '$2,500 - $5,000',
  '$5,000 - $10,000',
  '$10,000+',
] as const;

export const FIELD_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  companyMax: 120,
  timelineMax: 80,
  messageMin: 20,
  messageMax: 3000,
  turnstileMax: 2048,
  maxRequestBodyBytes: 16384,
} as const;

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const HEADER_INJECTION_PATTERN = /[\r\n\0]|%0a|%0d/i;

export function stripControlChars(input: string, preserveNewlines = false): string {
  if (preserveNewlines) {
    return input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
  }
  return input.replace(/[\x00-\x1F\x7F]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function sanitizeHeaderValue(input: string): string {
  return input.replace(/[\r\n\0]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > FIELD_LIMITS.emailMax) {
    return false;
  }
  if (HEADER_INJECTION_PATTERN.test(email)) {
    return false;
  }
  if (email.includes(',') || email.includes(';')) {
    return false;
  }
  return EMAIL_PATTERN.test(email);
}

export function validateContactPayload(raw: unknown): ContactValidationResult {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      valid: false,
      isSpam: false,
      errors: { message: 'Invalid submission payload.' },
    };
  }

  const input = raw as Record<string, unknown>;
  const errors: Partial<Record<keyof ContactFormPayload, string>> = {};

  // Honeypot check: bots often populate hidden fields
  const rawWebsite = typeof input.website === 'string' ? input.website.trim() : '';
  if (rawWebsite.length > 0) {
    return {
      valid: false,
      isSpam: true,
      errors: {},
    };
  }

  const rawName = typeof input.name === 'string' ? input.name : '';
  if (HEADER_INJECTION_PATTERN.test(rawName)) {
    errors.name = 'Name contains invalid characters.';
  }
  const name = stripControlChars(rawName, false);
  if (!errors.name) {
    if (name.length < FIELD_LIMITS.nameMin) {
      errors.name = `Please enter your name (at least ${FIELD_LIMITS.nameMin} characters).`;
    } else if (name.length > FIELD_LIMITS.nameMax) {
      errors.name = `Name must be ${FIELD_LIMITS.nameMax} characters or fewer.`;
    }
  }

  const rawEmail = typeof input.email === 'string' ? input.email.trim() : '';
  if (!isValidEmail(rawEmail)) {
    errors.email = 'Please enter a valid business or personal email address.';
  }

  const rawCompany = typeof input.company === 'string' ? input.company : '';
  const company = stripControlChars(rawCompany, false);
  if (company.length > FIELD_LIMITS.companyMax) {
    errors.company = `Company name must be ${FIELD_LIMITS.companyMax} characters or fewer.`;
  }

  const rawService = typeof input.serviceInterest === 'string' ? input.serviceInterest.trim() : '';
  const serviceInterest = ALLOWED_SERVICE_INTERESTS.includes(
    rawService as ServiceInterestOption,
  )
    ? (rawService as ServiceInterestOption)
    : null;
  if (!serviceInterest) {
    errors.serviceInterest = 'Please select a valid service area.';
  }

  const rawBudget =
    typeof input.budgetRange === 'string' && input.budgetRange.trim().length > 0
      ? input.budgetRange.trim()
      : 'Not sure yet';
  const budgetRange = ALLOWED_BUDGET_RANGES.includes(rawBudget as BudgetRangeOption)
    ? (rawBudget as BudgetRangeOption)
    : null;
  if (!budgetRange) {
    errors.budgetRange = 'Please select a valid budget range.';
  }

  const rawTimeline = typeof input.timeline === 'string' ? input.timeline : '';
  const timeline = stripControlChars(rawTimeline, false);
  if (timeline.length > FIELD_LIMITS.timelineMax) {
    errors.timeline = `Timeline must be ${FIELD_LIMITS.timelineMax} characters or fewer.`;
  }

  const rawMessage = typeof input.message === 'string' ? input.message : '';
  const message = stripControlChars(rawMessage, true);
  if (message.length < FIELD_LIMITS.messageMin) {
    errors.message = `Please describe your project in at least ${FIELD_LIMITS.messageMin} characters.`;
  } else if (message.length > FIELD_LIMITS.messageMax) {
    errors.message = `Project details must be ${FIELD_LIMITS.messageMax} characters or fewer.`;
  }

  const rawToken =
    typeof input.turnstileToken === 'string' ? input.turnstileToken.trim() : '';
  if (rawToken.length > FIELD_LIMITS.turnstileMax) {
    errors.turnstileToken = 'Verification token is invalid.';
  }

  if (Object.keys(errors).length > 0 || !serviceInterest || !budgetRange) {
    return {
      valid: false,
      isSpam: false,
      errors,
    };
  }

  return {
    valid: true,
    isSpam: false,
    errors: {},
    sanitized: {
      name,
      email: rawEmail,
      company,
      serviceInterest,
      budgetRange,
      timeline,
      message,
      turnstileToken: rawToken,
    },
  };
}
