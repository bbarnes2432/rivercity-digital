"use client";

import { FormEvent, ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import { readAttribution } from "./attribution";
import { trackSuccessfulLead } from "./gtag";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  defaultService?: string;
  /** "home": the home page's question and choices. "ai-audit": the free AI audit form on
   *  /ai-search-visibility, tagged "Free AI audit" in the lead email. */
  variant?: "contact" | "website-mockup" | "home" | "ai-audit";
  /** One line right under the submit button. */
  afterSubmit?: ReactNode;
  /** Shown just above the submit button, e.g. a "What happens next" list. */
  beforeSubmit?: ReactNode;
};

const HOME_CHOICES = [
  "Getting found on Google",
  "Getting recommended by AI",
  "Google or Meta ads",
  "A new website",
  "Answering and following up with leads",
  "Not sure yet",
];

function AuditFields() {
  return (
    <>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" required maxLength={120} autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="business">Business name</label>
        <input type="text" id="business" name="business" required maxLength={200} autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="website">Website (optional)</label>
        <input type="text" inputMode="url" id="website" name="website" maxLength={480} autoComplete="url" />
      </div>
      <div className="field">
        <label htmlFor="main-service">Main service</label>
        <input type="text" id="main-service" name="main-service" required maxLength={300} />
      </div>
      <div className="field">
        <label htmlFor="towns">Towns you serve</label>
        <input type="text" id="towns" name="towns" required maxLength={500} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" required maxLength={254} autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone</label>
        <input type="tel" id="phone" name="phone" required maxLength={40} autoComplete="tel" />
      </div>
    </>
  );
}

export default function ContactForm({ defaultService = "", variant = "contact", beforeSubmit, afterSubmit }: Props) {
  const isMockup = variant === "website-mockup";
  const isHome = variant === "home";
  const isAudit = variant === "ai-audit";
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;

    // The website field is a plain text input (not type="url") so the browser
    // never blocks a bare domain like "yoursite.com" with "please enter a valid
    // URL". We still normalize it to a real URL by prepending https:// before
    // it's sent, so people don't have to type the protocol themselves.
    const websiteEl = form.elements.namedItem("website") as HTMLInputElement | null;
    if (websiteEl) {
      const value = websiteEl.value.trim();
      if (value && !/^https?:\/\//i.test(value)) {
        websiteEl.value = `https://${value}`;
      }
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus("submitting");
    setErrorMsg(null);

    const fd = new FormData(form);
    // Whatever campaign brought them, captured on arrival by the hero form and
    // carried through the visit. It is what makes importing a closed deal back
    // to Google as an offline conversion possible later.
    const payload: Record<string, unknown> = { ...Object.fromEntries(fd.entries()), ...readAttribution() };
    if (isAudit) {
      // The lead email has no lines of its own for these two.
      payload.message = `Main service: ${fd.get("main-service")}\nTowns they serve: ${fd.get("towns")}`;
      delete payload["main-service"];
      delete payload.towns;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; dev?: boolean; ignored?: boolean };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Something didn't go through.");
        setStatus("error");
        return;
      }
      // Delivery is complete. Track before navigation, independently of pixels
      // or whether the thank-you route loads. Preview delivery never counts.
      if (!data.dev && !data.ignored) trackSuccessfulLead({
        email: String(fd.get("email") ?? ""), phone: String(fd.get("phone") ?? ""), name: String(fd.get("name") ?? ""),
      }, { page: window.location.pathname, form: isAudit ? "ai-audit" : "contact", service: String(fd.get("service") ?? "") });
      form.reset();
      router.push("/thank-you");
    } catch {
      setErrorMsg("Network hiccup — try again or email us directly.");
      setStatus("error");
    }
  };

  return (
    <form name="contact" method="POST" className="rcd-contact-form" onSubmit={handleSubmit}>
      {isMockup && <input type="hidden" name="source" value="Website design — project consultation" />}
      {isAudit && (
        <>
          <input type="hidden" name="source" value="Free AI audit" />
          <input type="hidden" name="service" value="AI search visibility" />
        </>
      )}
      {/* Honeypot */}
      <input
        type="text"
        name="bot-field"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />

      {isAudit ? <AuditFields /> : <>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input type="text" id="name" name="name" required placeholder="Your full name" autoComplete="name" />
      </div>

      <div className="field">
        <label htmlFor="email">{isMockup ? "Email address" : "Where can we reach you?"}</label>
        <input type="email" id="email" name="email" required placeholder="you@company.com" autoComplete="email" />
      </div>

      <div className="field">
        <label htmlFor="phone">Phone (optional)</label>
        <input type="tel" id="phone" name="phone" placeholder="(314) 555-0100" autoComplete="tel" />
      </div>

      <div className="field">
        <label htmlFor="website">{isMockup ? "Current website (optional)" : "Got a current site? Drop the URL"}</label>
        <input type="text" inputMode="url" id="website" name="website" placeholder="yoursite.com" autoComplete="url" />
      </div>

      <div className="field">
        <label htmlFor="service">{isMockup ? "What do you need?" : isHome ? "What do you want help with?" : "What are we looking at?"}</label>
        <select id="service" name="service" required defaultValue={defaultService}>
          <option value="" disabled>Pick one…</option>
          {isHome ? HOME_CHOICES.map((c) => <option key={c}>{c}</option>) : <>
          <option>New website</option>
          <option>Website redesign</option>
          {isMockup && (
            <>
              <option>Landing page</option>
              <option>Custom backend or CRM</option>
              <option>Complete business platform</option>
            </>
          )}
          <option>Local SEO</option>
          <option>AI search visibility</option>
          <option>Google or Meta ads</option>
          <option>Ongoing support</option>
          <option>Something else</option>
          </>}
        </select>
      </div>

      <div className="field">
        <label htmlFor="message">{isMockup ? "Tell us about your business" : "Tell us about it"}</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder={isMockup ? "Your business name, what you need built, and any tools or manual tasks you'd like to replace. A few sentences is enough." : "A few sentences is plenty. We'll come back with questions."}
        />
      </div>
      </>}

      {beforeSubmit}

      <button type="submit" className="btn btn-primary btn-lg rcd-contact-submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : status === "success" ? "Sent — we'll be in touch" : isAudit ? "Get your free AI audit" : "Show me my options →"}
      </button>
      {afterSubmit && <p className="rcd-contact-after">{afterSubmit}</p>}

      <p
        className="rcd-contact-status"
        data-state={status}
        aria-live="polite"
      >
        {status === "success" && (
          <>Got it. Same-day reply, most days.</>
        )}
        {status === "error" && (
          <>{errorMsg || "Something didn't go through."} Try again, or email{" "}
            <a href="mailto:hello@rivercitydigitalco.com">hello@rivercitydigitalco.com</a> — that always works.
          </>
        )}
      </p>
    </form>
  );
}
