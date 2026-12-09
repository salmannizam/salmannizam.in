"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Magnetic } from "@/components/motion/MotionPrimitives";

interface FieldErrors {
  fullName?: string;
  email?: string;
  company?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const startedAtRef = useRef<number>(Date.now());
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  const validateClient = (): FieldErrors => {
    const errs: FieldErrors = {};
    if (fullName.trim().length < 2) errs.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) errs.subject = "Please enter a brief subject.";
    if (message.trim().length < 15) {
      errs.message = "Please share at least 15 characters about your inquiry.";
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const clientErrs = validateClient();
    setFieldErrors(clientErrs);
    if (Object.keys(clientErrs).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          company,
          phone,
          subject,
          message,
          website,
          startedAt: startedAtRef.current,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!res.ok || !data.ok) {
        setErrorMessage(data.error || "Unable to send your message right now. Please try again.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setSuccessMessage(
        data.message || "Thank you for reaching out. Your inquiry has been recorded."
      );
      setFullName("");
      setEmail("");
      setCompany("");
      setPhone("");
      setSubject("");
      setMessage("");
      setFieldErrors({});
      startedAtRef.current = Date.now();
    } catch {
      setErrorMessage(
        "Network error while submitting your message. Please try again or email directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl border border-border-dark bg-charcoal text-sm text-ink-light placeholder:text-ink-light-muted/55 focus:outline-none focus:border-copper focus:ring-1 focus:ring-copper/30 transition-colors";

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      className="rounded-2xl border border-border-dark bg-surface p-7 sm:p-10 space-y-6 theme-shadow-lg"
    >
      <div className="space-y-1.5 pb-5 border-b border-border-dark">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
          Direct Inquiry Form
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink-light">
          Send a Message
        </h2>
      </div>

      {successMessage ? (
        <div
          role="status"
          className="p-4 rounded-xl border border-teal-tech/35 bg-teal-tech/10 text-ink-light flex items-start gap-3 text-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-teal-tech shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-ink-light">Message Received</p>
            <p className="text-ink-light-muted mt-0.5">{successMessage}</p>
          </div>
        </div>
      ) : null}

      {errorMessage ? (
        <div
          role="alert"
          className="p-4 rounded-xl border border-[var(--theme-danger-border)] bg-[var(--theme-danger-bg)] text-[var(--theme-danger-text)] flex items-start gap-3 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-[var(--theme-danger-text)] shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block text-xs font-mono uppercase tracking-wider text-ink-light-muted"
          >
            Full Name <span className="text-copper">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
          {fieldErrors.fullName ? (
            <p className="text-xs text-[var(--theme-danger-text)]">{fieldErrors.fullName}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-mono uppercase tracking-wider text-ink-light-muted"
          >
            Email Address <span className="text-copper">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
          {fieldErrors.email ? (
            <p className="text-xs text-[var(--theme-danger-text)]">{fieldErrors.email}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="company"
            className="block text-xs font-mono uppercase tracking-wider text-ink-light-muted"
          >
            Company <span className="opacity-60">(Optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization or startup"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-xs font-mono uppercase tracking-wider text-ink-light-muted"
          >
            Phone <span className="opacity-60">(Optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="subject"
          className="block text-xs font-mono uppercase tracking-wider text-ink-light-muted"
        >
          Subject <span className="text-copper">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="SaaS architecture, product build, partnership, or technical consultation"
          className={inputClass}
        />
        {fieldErrors.subject ? (
          <p className="text-xs text-[var(--theme-danger-text)]">{fieldErrors.subject}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="block text-xs font-mono uppercase tracking-wider text-ink-light-muted"
        >
          Message <span className="text-copper">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share context about your product, timeline, architecture goals, or how we can work together..."
          className={`${inputClass} resize-y`}
        />
        {fieldErrors.message ? (
          <p className="text-xs text-[var(--theme-danger-text)]">{fieldErrors.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3">
        <p className="text-xs font-mono text-ink-light-muted">
          Server-validated · Rate-limited · Stored securely
        </p>
        <Magnetic strength={0.18}>
          <button
            type="submit"
            disabled={submitting}
            className="cta-sheen inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-copper text-obsidian font-semibold text-sm hover:bg-copper-light transition-all duration-300 shadow-lg shadow-copper/15 disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </Magnetic>
      </div>
    </form>
  );
}
