import { FormEvent, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AlertTriangle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

const isEmailServiceConfigured = Boolean(
  EMAILJS_SERVICE_ID?.trim() && EMAILJS_TEMPLATE_ID?.trim() && EMAILJS_PUBLIC_KEY?.trim(),
);

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const isSubmittingRef = useRef(false);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Name must be at least 2 characters.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g., name@example.com).';
    }

    if (!form.subject.trim()) {
      nextErrors.subject = 'Please add a subject for your message.';
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Please write a message before sending.';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters long.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState === 'success' || submitState === 'error') {
      setSubmitState('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current || submitState === 'submitting') return;

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!isEmailServiceConfigured) {
      setSubmitState('error');
      setFeedbackMessage(
        'Email delivery is not configured yet (missing EmailJS environment variables in .env). Please configure VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY, or use the direct email link below.',
      );
      return;
    }

    isSubmittingRef.current = true;
    setSubmitState('submitting');
    setFeedbackMessage('');

    const submittedAt = new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date());

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID!,
        EMAILJS_TEMPLATE_ID!,
        {
          name: values.fullName.trim(),
          email: values.email.trim(),
          title: values.subject.trim(),
          message: values.message.trim(),
          time: submittedAt,
        },
        { publicKey: EMAILJS_PUBLIC_KEY! },
      );

      if (response.status >= 200 && response.status < 300) {
        setSubmitState('success');
        setFeedbackMessage(
          'Thank you! Your message has been sent and accepted by the email service. I will get back to you soon.',
        );
        setValues({ fullName: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(`Unexpected email provider status: ${response.status}`);
      }
    } catch (err) {
      let detail = 'Unable to send email at the moment.';
      if (err instanceof Error && err.message) {
        detail = err.message;
      } else if (
        typeof err === 'object' &&
        err !== null &&
        'text' in err &&
        typeof (err as { text: unknown }).text === 'string' &&
        (err as { text: string }).text.trim()
      ) {
        detail = (err as { text: string }).text;
      }
      setSubmitState('error');
      setFeedbackMessage(
        `Could not deliver your message (${detail}). Please try again or email directly at ${PROFILE.personalEmail}.`,
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const mailtoFallbackHref = `mailto:${PROFILE.personalEmail}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry',
  )}&body=${encodeURIComponent(
    values.message ? `From: ${values.fullName} (${values.email})\n\n${values.message}` : '',
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-taupe/40 bg-cream p-6 sm:p-8 shadow-editorial"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-taupe/25 pb-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-espresso">Send a Message</h3>
          <p className="mt-0.5 text-xs text-muted">
            Direct delivery to {PROFILE.personalEmail} via EmailJS
          </p>
        </div>
        {!isEmailServiceConfigured && (
          <span className="rounded-full border border-taupe/45 bg-beige px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mocha">
            Setup Needed (.env)
          </span>
        )}
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label
              htmlFor="contact-fullName"
              className="block font-mono text-xs font-medium uppercase tracking-wider text-espresso"
            >
              Full Name <span className="text-mocha">*</span>
            </label>
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-fullName' : undefined}
              placeholder="Your full name"
              className={`mt-1.5 w-full rounded-lg border bg-beige/35 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 transition-colors focus:bg-cream focus:outline-none focus:ring-2 focus:ring-mocha/40 ${
                errors.fullName ? 'border-espresso' : 'border-taupe/45 focus:border-mocha'
              }`}
            />
            {errors.fullName && (
              <p id="error-fullName" role="alert" className="mt-1.5 text-xs font-medium text-mocha">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-xs font-medium uppercase tracking-wider text-espresso"
            >
              Email Address <span className="text-mocha">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              placeholder="you@example.com"
              className={`mt-1.5 w-full rounded-lg border bg-beige/35 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 transition-colors focus:bg-cream focus:outline-none focus:ring-2 focus:ring-mocha/40 ${
                errors.email ? 'border-espresso' : 'border-taupe/45 focus:border-mocha'
              }`}
            />
            {errors.email && (
              <p id="error-email" role="alert" className="mt-1.5 text-xs font-medium text-mocha">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="contact-subject"
            className="block font-mono text-xs font-medium uppercase tracking-wider text-espresso"
          >
            Subject <span className="text-mocha">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'error-subject' : undefined}
            placeholder="Internship opportunity, collaboration, hackathon..."
            className={`mt-1.5 w-full rounded-lg border bg-beige/35 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 transition-colors focus:bg-cream focus:outline-none focus:ring-2 focus:ring-mocha/40 ${
              errors.subject ? 'border-espresso' : 'border-taupe/45 focus:border-mocha'
            }`}
          />
          {errors.subject && (
            <p id="error-subject" role="alert" className="mt-1.5 text-xs font-medium text-mocha">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs font-medium uppercase tracking-wider text-espresso"
          >
            Message <span className="text-mocha">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            placeholder="Tell me about your project, role, or idea..."
            className={`mt-1.5 w-full resize-y rounded-lg border bg-beige/35 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/70 transition-colors focus:bg-cream focus:outline-none focus:ring-2 focus:ring-mocha/40 ${
              errors.message ? 'border-espresso' : 'border-taupe/45 focus:border-mocha'
            }`}
          />
          {errors.message && (
            <p id="error-message" role="alert" className="mt-1.5 text-xs font-medium text-mocha">
              {errors.message}
            </p>
          )}
        </div>

        {/* Submission Feedback */}
        {submitState === 'success' && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-xl border border-mocha/35 bg-beige/80 p-3.5 text-xs sm:text-sm text-espresso"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mocha" />
            <p>{feedbackMessage}</p>
          </div>
        )}

        {submitState === 'error' && (
          <div
            role="alert"
            className="space-y-2.5 rounded-xl border border-espresso/40 bg-beige p-4 text-xs sm:text-sm text-espresso"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-mocha" />
              <p>{feedbackMessage}</p>
            </div>
            <a
              href={mailtoFallbackHref}
              className="inline-flex items-center gap-1.5 rounded-lg border border-mocha/40 bg-cream px-3 py-1.5 font-mono text-xs font-medium text-mocha transition-colors hover:bg-mocha hover:text-cream"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Compose in Email Client</span>
            </a>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitState === 'submitting'}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-mocha px-6 py-3 text-sm font-medium text-cream shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-espresso hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {submitState === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending Message...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
