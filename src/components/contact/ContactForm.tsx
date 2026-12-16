'use client';

import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '@/config/site';
import {
  ALLOWED_BUDGET_RANGES,
  ALLOWED_SERVICE_INTERESTS,
  FIELD_LIMITS,
  validateContactPayload,
} from '@/lib/validation';
import type {
  BudgetRangeOption,
  ContactApiResponse,
  ContactFormPayload,
  ServiceInterestOption,
} from '@/types';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback': () => void;
          'error-callback': () => void;
          theme?: 'light' | 'dark' | 'auto';
        },
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceInterest, setServiceInterest] =
    useState<ServiceInterestOption>('Website Development');
  const [budgetRange, setBudgetRange] = useState<BudgetRangeOption>('Not sure yet');
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [turnstileToken, setTurnstileToken] = useState('');

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormPayload, string>>
  >({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  );

  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const hasTurnstileKey = Boolean(siteConfig.turnstileSiteKey);

  const renderTurnstileWidget = () => {
    if (
      !hasTurnstileKey ||
      !turnstileContainerRef.current ||
      !window.turnstile ||
      turnstileWidgetIdRef.current
    ) {
      return;
    }

    turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: siteConfig.turnstileSiteKey,
      theme: 'light',
      callback: (token: string) => setTurnstileToken(token),
      'expired-callback': () => setTurnstileToken(''),
      'error-callback': () => setTurnstileToken(''),
    });
  };

  useEffect(() => {
    renderTurnstileWidget();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === 'submitting') return;

    const payload: ContactFormPayload = {
      name,
      email,
      company,
      serviceInterest,
      budgetRange,
      timeline,
      message,
      website,
      turnstileToken,
    };

    const validation = validateContactPayload(payload);
    if (!validation.valid) {
      if (validation.isSpam) {
        // Silently show generic confirmation to automated bots
        setSubmitState('success');
        setStatusMessage('Thank you. Your inquiry has been received.');
        return;
      }
      setFieldErrors(validation.errors);
      setSubmitState('error');
      setStatusMessage('Please review the highlighted fields before submitting.');
      return;
    }

    if (hasTurnstileKey && !turnstileToken) {
      setFieldErrors({
        turnstileToken: 'Please complete the spam verification check before sending.',
      });
      setSubmitState('error');
      setStatusMessage('Please complete the verification check.');
      return;
    }

    setFieldErrors({});
    setStatusMessage(null);
    setSubmitState('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        setFieldErrors(data.errors ?? {});
        setSubmitState('error');
        setStatusMessage(
          data.message ||
            'Unable to send your inquiry right now. Please try again or email us directly.',
        );
        if (hasTurnstileKey && window.turnstile && turnstileWidgetIdRef.current) {
          window.turnstile.reset(turnstileWidgetIdRef.current);
          setTurnstileToken('');
        }
        return;
      }

      setSubmitState('success');
      setStatusMessage(
        data.message ||
          'Your project inquiry has been received. We will respond within 1 to 2 business days.',
      );
      setName('');
      setEmail('');
      setCompany('');
      setTimeline('');
      setMessage('');
      setWebsite('');
      setTurnstileToken('');
      if (hasTurnstileKey && window.turnstile && turnstileWidgetIdRef.current) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
    } catch {
      setSubmitState('error');
      setStatusMessage(
        'A network error occurred while submitting your inquiry. Please try again or email us directly.',
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      {hasTurnstileKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={renderTurnstileWidget}
        />
      ) : null}

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-slate-900"
            >
              Full Name <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={FIELD_LIMITS.nameMax}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
              placeholder="Alex Lindqvist"
              className={cn(
                'mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400',
                fieldErrors.name ? 'border-red-600' : 'border-slate-300',
              )}
            />
            {fieldErrors.name ? (
              <p id="contact-name-error" className="mt-1.5 text-xs text-red-700">
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-slate-900"
            >
              Business Email <span className="text-red-700">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={FIELD_LIMITS.emailMax}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
              placeholder="alex@company.com"
              className={cn(
                'mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400',
                fieldErrors.email ? 'border-red-600' : 'border-slate-300',
              )}
            />
            {fieldErrors.email ? (
              <p id="contact-email-error" className="mt-1.5 text-xs text-red-700">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-company"
              className="block text-sm font-medium text-slate-900"
            >
              Company or Organization
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              maxLength={FIELD_LIMITS.companyMax}
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              aria-invalid={Boolean(fieldErrors.company)}
              placeholder="Optional"
              className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
            />
            {fieldErrors.company ? (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.company}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="block text-sm font-medium text-slate-900"
            >
              Primary Service Needed <span className="text-red-700">*</span>
            </label>
            <select
              id="contact-service"
              name="serviceInterest"
              value={serviceInterest}
              onChange={(e) => setServiceInterest(e.target.value as ServiceInterestOption)}
              className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
            >
              {ALLOWED_SERVICE_INTERESTS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-budget"
              className="block text-sm font-medium text-slate-900"
            >
              Estimated Budget Range
            </label>
            <select
              id="contact-budget"
              name="budgetRange"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value as BudgetRangeOption)}
              className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
            >
              {ALLOWED_BUDGET_RANGES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-timeline"
              className="block text-sm font-medium text-slate-900"
            >
              Target Launch Timeline
            </label>
            <input
              id="contact-timeline"
              name="timeline"
              type="text"
              maxLength={FIELD_LIMITS.timelineMax}
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              placeholder="e.g., Within 4 to 6 weeks"
              className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-slate-900"
          >
            Project Requirements &amp; Goals <span className="text-red-700">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={FIELD_LIMITS.messageMax}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? 'contact-message-error' : 'contact-message-help'}
            placeholder="Describe your business, the pages or features you need, and whether you require ongoing website maintenance."
            className={cn(
              'mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400',
              fieldErrors.message ? 'border-red-600' : 'border-slate-300',
            )}
          />
          <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
            <span id="contact-message-help">Minimum {FIELD_LIMITS.messageMin} characters.</span>
            <span className="font-mono tabular-nums">
              {message.length}/{FIELD_LIMITS.messageMax}
            </span>
          </div>
          {fieldErrors.message ? (
            <p id="contact-message-error" className="mt-1 text-xs text-red-700">
              {fieldErrors.message}
            </p>
          ) : null}
        </div>

        {/* Honeypot field hidden from human visitors */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field blank</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {hasTurnstileKey ? (
          <div>
            <div ref={turnstileContainerRef} />
            {fieldErrors.turnstileToken ? (
              <p className="mt-1.5 text-xs text-red-700">{fieldErrors.turnstileToken}</p>
            ) : null}
          </div>
        ) : null}

        {statusMessage ? (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              'flex items-start gap-3 rounded-lg border p-4 text-sm',
              submitState === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-red-200 bg-red-50 text-red-950',
            )}
          >
            {submitState === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
            )}
            <span>{statusMessage}</span>
          </div>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-slate-500">
            By submitting, you agree to our{' '}
            <Link href="/privacy" className="font-medium text-slate-700 underline">
              Privacy Policy
            </Link>
            . We only use your details to respond to your inquiry.
          </p>

          <button
            type="submit"
            disabled={submitState === 'submitting'}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {submitState === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : (
              <span>Submit Inquiry</span>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
