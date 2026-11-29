"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PREFILL_IDEA_EVENT } from "@/components/products/ProductCatalog";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/lib/site";

/**
 * "What should we build next?" Visitors type an idea and send it on WhatsApp
 * or by email; the message is pre-filled with what they wrote. Nothing is
 * stored on the site.
 */
export function IdeaBox() {
  const ideaId = useId();
  const nameId = useId();
  const errorId = useId();
  const [idea, setIdea] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const ideaRef = useRef<HTMLTextAreaElement>(null);

  // "Suggest it" from an empty search fills the box with what was searched.
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const searched = (event as CustomEvent<string>).detail;
      if (searched) setIdea(`I was looking for: ${searched}\n\n`);
      setError(false);
      window.setTimeout(() => ideaRef.current?.focus({ preventScroll: true }), 400);
    };
    window.addEventListener(PREFILL_IDEA_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_IDEA_EVENT, onPrefill);
  }, []);

  const message = () =>
    [
      "Hi Imtiyaz, I have an idea for a product you could build:",
      "",
      idea.trim(),
      ...(name.trim() ? ["", `— ${name.trim()}`] : []),
    ].join("\n");

  const send = (channel: "whatsapp" | "email") => {
    if (!idea.trim()) {
      setError(true);
      document.getElementById(ideaId)?.focus();
      return;
    }
    trackEvent("product_idea_send", { channel });
    if (channel === "whatsapp") {
      window.open(
        `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message())}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else {
      const subject = encodeURIComponent("A product idea");
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(message())}`;
    }
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        send("whatsapp");
      }}
      className="rounded-card border border-line-strong bg-surface p-6 md:p-8"
    >
      <label htmlFor={ideaId} className="block text-[16px] font-semibold">
        What would make your work easier?
      </label>
      <p className="mt-1 text-[14px] text-muted">
        A task you repeat every day, a tool you wish existed, anything that slows your team down.
      </p>
      <textarea
        ref={ideaRef}
        id={ideaId}
        value={idea}
        onChange={(event) => {
          setIdea(event.target.value);
          if (error && event.target.value.trim()) setError(false);
        }}
        rows={5}
        aria-invalid={error || undefined}
        aria-describedby={error ? errorId : undefined}
        placeholder="e.g. We run a small travel agency and spend hours every week making quotes by hand…"
        className="mt-3 block w-full resize-y rounded-xl border border-line-strong bg-paper px-4 py-3 text-[16px] leading-[1.5] text-ink placeholder:text-faint focus:border-ink focus:outline-none aria-[invalid=true]:border-gold-text"
      />
      {error && (
        <p id={errorId} className="mt-2 text-[14px] font-semibold text-gold-text">
          Tell us a little about your idea first.
        </p>
      )}

      <label htmlFor={nameId} className="mt-5 block text-[16px] font-semibold">
        Your name and business <span className="font-normal text-muted">(optional)</span>
      </label>
      <input
        id={nameId}
        value={name}
        onChange={(event) => setName(event.target.value)}
        autoComplete="name"
        placeholder="e.g. Neha, Kapoor Travels"
        className="mt-3 block min-h-12 w-full rounded-xl border border-line-strong bg-paper px-4 text-[16px] text-ink placeholder:text-faint focus:border-ink focus:outline-none"
      />

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="btn cursor-pointer bg-navy text-white hover:bg-navy-deep">
          Send on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </button>
        <button
          type="button"
          onClick={() => send("email")}
          className="btn cursor-pointer text-ink shadow-[inset_0_0_0_1px_#cfc8ba] hover:shadow-[inset_0_0_0_1px_var(--color-ink)]"
        >
          Send by email
        </button>
      </div>
      <p className="mt-4 text-[13px] text-muted">
        Your message opens in WhatsApp or your email app, ready to send. Nothing is saved on this site.
      </p>
    </form>
  );
}
