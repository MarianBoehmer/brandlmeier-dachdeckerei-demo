'use client';

import { useState, type FormEvent } from 'react';
import type { ContactProps } from './_interfaces';

/**
 * DirectContact — split contact with editorial form + Google Map.
 * Distinctive: form fields use only a 1.5px bottom border with floating labels
 * (no boxed inputs, no rounded corners, no fill) — looks closer to a printed
 * Auftragsformular than a default web form, which fits the Handwerker tone.
 */

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

const FIELD_INPUT_CLASS =
  'w-full bg-transparent border-0 border-b-[1.5px] border-[var(--color-neutral-300)] focus:border-[var(--color-accent)] outline-none px-0 py-3 text-base text-[var(--color-neutral-900)] transition-colors duration-200 peer placeholder-transparent';

const FIELD_LABEL_CLASS =
  'absolute left-0 top-3 text-base text-[var(--color-neutral-500)] transition-all duration-200 pointer-events-none peer-focus:-top-1.5 peer-focus:text-xs peer-focus:text-[var(--color-accent)] peer-[:not(:placeholder-shown)]:-top-1.5 peer-[:not(:placeholder-shown)]:text-xs';

export default function DirectContact({
  eyebrow,
  headline,
  subheadline,
  phone,
  phoneTel,
  emergencyNote,
  email,
  address,
  openingHours,
  inquiryOptions,
  googleMapsEmbedUrl,
}: ContactProps) {
  const [name, setName] = useState('');
  const [telefon, setTelefon] = useState('');
  const [emailVal, setEmailVal] = useState('');
  const [anliegen, setAnliegen] = useState('');
  const [message, setMessage] = useState('');
  const [datenschutz, setDatenschutz] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Use the canonical inquiry options from spec, fallback to props
  const options =
    inquiryOptions && inquiryOptions.length > 0
      ? inquiryOptions
      : ['Sanierung', 'Notdienst', 'Spenglerei', 'Sonstiges'];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend — log + show success.
    // eslint-disable-next-line no-console
    console.log('Kontakt-Anfrage:', {
      name,
      telefon,
      email: emailVal,
      anliegen,
      message,
      datenschutz,
    });
    setSubmitted(true);
    setName('');
    setTelefon('');
    setEmailVal('');
    setAnliegen('');
    setMessage('');
    setDatenschutz(false);
    setTimeout(() => setSubmitted(false), 5000);
  }

  // Use the embed URL from props or fall back to a public Maps embed.
  const mapSrc =
    googleMapsEmbedUrl && googleMapsEmbedUrl.includes('embed')
      ? googleMapsEmbedUrl
      : `https://www.google.com/maps?q=${encodeURIComponent(`${address.street} ${address.plz} ${address.city}`)}&output=embed`;

  return (
    <section
      id="kontakt"
      className="bg-[var(--color-neutral-50)] py-[var(--section-py-lg)] sm:py-32"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT — Contact info */}
          <div className="col-span-12 lg:col-span-5">
            <p className="uppercase tracking-wide text-sm text-[var(--color-accent)] mb-4 font-medium">
              {eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl tracking-[-0.02em] text-[var(--color-neutral-900)] mb-4">
              {headline}
            </h2>
            <p className="text-base text-[var(--color-neutral-600)] mb-10 max-w-prose leading-relaxed">
              {subheadline}
            </p>

            <a
              href={`tel:${phoneTel || phone.replace(/\s/g, '')}`}
              className="font-display text-3xl sm:text-4xl font-semibold text-[var(--color-neutral-900)] hover:text-[var(--color-accent)] transition-colors duration-300 block mb-2 tracking-[-0.02em]"
            >
              {phone}
            </a>
            <p className="text-[var(--color-accent)] font-medium text-sm mb-10">
              {emergencyNote || '24 Stunden bei Sturmschäden erreichbar'}
            </p>

            <ul className="mt-8 space-y-4 text-base text-[var(--color-neutral-700)]">
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-accent)] mt-0.5">
                  <MailIcon />
                </span>
                <a
                  href={`mailto:${email}`}
                  className="hover:text-[var(--color-accent)] transition-colors break-all"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-accent)] mt-0.5">
                  <PinIcon />
                </span>
                <span>
                  {address.street}, {address.plz} {address.city}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-accent)] mt-0.5">
                  <ClockIcon />
                </span>
                <span>{openingHours}</span>
              </li>
            </ul>
          </div>

          {/* RIGHT — Form */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            {submitted && (
              <div
                role="status"
                className="bg-[var(--color-accent)]/10 border-l-4 border-[var(--color-accent)] text-[var(--color-neutral-900)] p-4 mb-6"
              >
                Vielen Dank — Franz meldet sich werktags innerhalb von zwei Stunden bei Ihnen.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-7" noValidate>
              {/* Name */}
              <div className="relative">
                <input
                  id="kontakt-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder=" "
                  required
                  autoComplete="name"
                  className={FIELD_INPUT_CLASS}
                />
                <label htmlFor="kontakt-name" className={FIELD_LABEL_CLASS}>
                  Name
                </label>
              </div>

              {/* Telefon */}
              <div className="relative">
                <input
                  id="kontakt-telefon"
                  type="tel"
                  value={telefon}
                  onChange={(e) => setTelefon(e.target.value)}
                  placeholder=" "
                  required
                  autoComplete="tel"
                  className={FIELD_INPUT_CLASS}
                />
                <label htmlFor="kontakt-telefon" className={FIELD_LABEL_CLASS}>
                  Telefon
                </label>
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  id="kontakt-email"
                  type="email"
                  value={emailVal}
                  onChange={(e) => setEmailVal(e.target.value)}
                  placeholder=" "
                  autoComplete="email"
                  className={FIELD_INPUT_CLASS}
                />
                <label htmlFor="kontakt-email" className={FIELD_LABEL_CLASS}>
                  E-Mail
                </label>
              </div>

              {/* Anliegen — select */}
              <div className="relative">
                <select
                  id="kontakt-anliegen"
                  value={anliegen}
                  onChange={(e) => setAnliegen(e.target.value)}
                  required
                  className={`${FIELD_INPUT_CLASS} appearance-none cursor-pointer ${
                    anliegen === '' ? 'text-[var(--color-neutral-500)]' : ''
                  }`}
                  style={{
                    backgroundImage:
                      'linear-gradient(45deg, transparent 50%, var(--color-neutral-500) 50%), linear-gradient(135deg, var(--color-neutral-500) 50%, transparent 50%)',
                    backgroundPosition:
                      'calc(100% - 14px) calc(50% - 2px), calc(100% - 9px) calc(50% - 2px)',
                    backgroundSize: '5px 5px, 5px 5px',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  <option value="" disabled hidden>
                    {' '}
                  </option>
                  {options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <label
                  htmlFor="kontakt-anliegen"
                  className={`absolute left-0 transition-all duration-200 pointer-events-none ${
                    anliegen === ''
                      ? 'top-3 text-base text-[var(--color-neutral-500)]'
                      : '-top-1.5 text-xs text-[var(--color-accent)]'
                  }`}
                >
                  Anliegen
                </label>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  id="kontakt-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder=" "
                  className={`${FIELD_INPUT_CLASS} resize-none`}
                />
                <label htmlFor="kontakt-message" className={FIELD_LABEL_CLASS}>
                  Nachricht
                </label>
              </div>

              {/* Datenschutz */}
              <div className="flex items-start gap-3 mt-4">
                <input
                  id="kontakt-datenschutz"
                  type="checkbox"
                  required
                  checked={datenschutz}
                  onChange={(e) => setDatenschutz(e.target.checked)}
                  className="mt-1 w-4 h-4 cursor-pointer"
                  style={{ accentColor: 'var(--color-accent)' }}
                />
                <label
                  htmlFor="kontakt-datenschutz"
                  className="text-sm text-[var(--color-neutral-700)] leading-relaxed cursor-pointer"
                >
                  Ich habe die{' '}
                  <a href="/datenschutz" className="underline text-[var(--color-accent)]">
                    Datenschutzerklärung
                  </a>{' '}
                  gelesen und stimme der Verarbeitung zu.
                </label>
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[var(--color-accent)] text-white px-8 py-4 text-base font-medium hover:bg-[var(--color-accent-hover)] hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
                  style={{ borderRadius: 'var(--radius-button)' }}
                >
                  Anfrage senden
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-16">
          <div
            className="aspect-video w-full overflow-hidden border border-[var(--color-neutral-200)]"
            style={{
              borderRadius: 'var(--radius-card)',
              filter: 'grayscale(0.3) saturate(0.85)',
            }}
          >
            <iframe
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Standort ${address.street}, ${address.city}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
