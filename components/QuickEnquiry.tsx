"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/lib/site";

const PROBLEMS = [
  "Leads and follow-ups",
  "Payments and invoices",
  "Orders and day-to-day work",
  "Seeing my numbers",
  "Bookings and enquiries",
  "Something else",
];
const TEAM = ["Just me", "2 to 10 people", "11 to 50 people", "51 to 200 people", "201 to 1,000 people", "More than 1,000"];
const TIMES = ["Morning", "Afternoon", "Evening"];

type Step = 0 | 1 | 2 | 3;

function Option({ label, onPick }: { label: string; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      className="flex min-h-14 w-full cursor-pointer items-center justify-between rounded-[14px] bg-surface px-5 text-left text-[16px] font-medium text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] transition-shadow hover:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
    >
      {label}
      <span aria-hidden="true" className="text-muted">→</span>
    </button>
  );
}

/**
 * "Book your free call": a short form that books the first call.
 * Two taps (what it's about, team size), then name and phone, and it's sent
 * straight to us (/api/enquiry). A thank-you follows, with WhatsApp for
 * anyone who wants to reach us faster.
 */
export function QuickEnquiry() {
  const id = useId();
  const [step, setStep] = useState<Step>(0);
  const [problem, setProblem] = useState("");
  const [team, setTeam] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move focus to each new question so keyboard and screen-reader users follow along
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  const go = (next: Step) => {
    moved.current = true;
    setStep(next);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problem,
          team,
          name,
          phone: `+91 ${phone}`,
          time,
          website: form.get("website"),
          page: window.location.pathname,
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      trackEvent("generate_lead", { method: "call_request", problem, team });
      setStatus("idle");
      go(3);
    } catch {
      setStatus("error");
    }
  };

  const heading = (text: string) => (
    <h3 ref={headingRef} tabIndex={-1} className="font-display text-[28px] leading-[1.15] tracking-[-0.015em] outline-none">
      {text}
    </h3>
  );

  const whatsapp = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    `Hi Imtiyaz, I just asked for a call on your website. It's about: ${problem || "my business"}.`,
  )}`;

  return (
    <div id="enquiry" className="scroll-mt-28 rounded-card bg-paper p-6 text-ink md:p-9">
      {step < 3 && (
        <div className="mb-6 flex items-center justify-between">
          <p className="text-[14px] font-semibold text-gold-text">Book your free call</p>
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-muted">{step === 0 ? "Takes 20 seconds" : `${step + 1} of 3`}</span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-pill transition-all ${i === step ? "w-6 bg-navy" : i < step ? "w-1.5 bg-navy" : "w-1.5 bg-line-strong"}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div key={step} className="animate-step-in">
        {step === 0 && (
          <>
            {heading("What should the call be about?")}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {PROBLEMS.map((label) => (
                <Option
                  key={label}
                  label={label}
                  onPick={() => {
                    setProblem(label);
                    go(1);
                  }}
                />
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            {heading("How big is your team?")}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {TEAM.map((label) => (
                <Option
                  key={label}
                  label={label}
                  onPick={() => {
                    setTeam(label);
                    go(2);
                  }}
                />
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <form onSubmit={submit}>
            {heading("Where should we call you?")}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-name`} className="text-[14px] font-semibold">
                  Your name
                </label>
                <input
                  id={`${id}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-1.5 block min-h-12 w-full rounded-[12px] border border-line-strong bg-surface px-4 text-[16px] text-ink focus:border-ink focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor={`${id}-phone`} className="text-[14px] font-semibold">
                  Phone number
                </label>
                <div className="mt-1.5 flex min-h-12 items-center rounded-[12px] border border-line-strong bg-surface focus-within:border-ink">
                  <span className="pl-4 text-[16px] text-muted">+91</span>
                  <input
                    id={`${id}-phone`}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel-national"
                    pattern="[0-9 ]{10,14}"
                    title="A 10-digit mobile number"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value.replace(/[^0-9 ]/g, ""))}
                    className="block w-full bg-transparent px-2.5 text-[16px] text-ink focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <fieldset className="mt-5">
              <legend className="text-[14px] font-semibold">
                Best time to call <span className="font-normal text-muted">(optional)</span>
              </legend>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup">
                {TIMES.map((label) => (
                  <button
                    key={label}
                    type="button"
                    role="radio"
                    aria-checked={time === label}
                    onClick={() => setTime(time === label ? "" : label)}
                    className={`min-h-10 cursor-pointer rounded-pill px-4 text-[14px] font-medium transition-colors ${
                      time === label ? "bg-navy text-white" : "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Honeypot: hidden from people, filled by bots */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn mt-7 w-full cursor-pointer bg-navy text-white hover:bg-navy-deep disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? "Sending…" : "Request my free call"}
            </button>
            {status === "error" && (
              <p role="alert" className="mt-3 text-[14px] text-body">
                That didn&apos;t go through. Please try again, or{" "}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-gold underline-offset-4">
                  message us on WhatsApp
                </a>
                .
              </p>
            )}
          </form>
        )}

        {step === 3 && (
          <>
            {heading(`Thanks${name ? `, ${name.trim().split(" ")[0]}` : ""}. It's noted.`)}
            <p className="mt-3 text-[16px] text-body">
              Imtiyaz will call you on <span className="font-semibold text-ink">+91 {phone}</span>
              {time ? ` in the ${time.toLowerCase()}` : ""} to talk it through.
            </p>
            <div className="mt-7 border-t border-line pt-6">
              <p className="text-[15px] text-body">Want to reach us faster?</p>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "enquiry_thanks" })}
                className="btn mt-3 bg-navy text-white no-underline hover:bg-navy-deep hover:text-white"
              >
                Message on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </>
        )}
      </div>

      {(step === 1 || step === 2) && (
        <button
          type="button"
          onClick={() => go((step - 1) as Step)}
          className="mt-6 cursor-pointer text-[14px] font-medium text-muted hover:text-ink"
        >
          <span aria-hidden="true">←</span> Back
        </button>
      )}
    </div>
  );
}
