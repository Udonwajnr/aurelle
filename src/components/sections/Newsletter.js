"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import RevealText from "@/components/ui/RevealText";
import { subscribe } from "@/lib/newsletter";
import { validateEmail } from "@/lib/utils";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    const input = event.currentTarget.elements.email;
    const problem = validateEmail(email.trim());
    setError(problem);
    if (problem) {
      input.focus();
      return;
    }

    setStatus("sending");
    try {
      await subscribe(email.trim());
      setStatus("done");
    } catch {
      setStatus("idle");
      setError("That did not go through. Please try again.");
    }
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-title"
      className="grid gap-12 bg-ivory px-(--gutter) py-28 lg:grid-cols-12 lg:gap-6 wide:py-48"
    >
      <RevealText
        as="h2"
        id="newsletter-title"
        className="font-display text-[clamp(2.75rem,6.4vw,7rem)] leading-[1.02] tracking-[-0.02em] text-balance lg:col-span-7"
      >
        Letters, when there is something to say.
      </RevealText>

      <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
        <div role="status">
          {status === "done" && (
            <p className="font-display text-3xl leading-snug text-balance">
              Thank you. Sign-ups open soon, so nothing has been saved yet.
            </p>
          )}
        </div>
        {status !== "done" && (
          <form noValidate onSubmit={handleSubmit}>
            <p className="mb-8 text-lg leading-relaxed">
              New products, seasonal advice and nothing in between.
            </p>
            <label htmlFor="newsletter-email">Email address</label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              aria-invalid={Boolean(error)}
              aria-describedby="newsletter-error"
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError(validateEmail(event.target.value.trim()));
              }}
              className="mt-1 w-full border-b border-forest bg-transparent py-3 text-xl focus:border-b-2 focus-visible:outline-none aria-invalid:border-b-2"
            />
            <p
              id="newsletter-error"
              role="alert"
              className="mt-2 min-h-12 leading-snug"
            >
              {error}
            </p>
            <Button type="submit" className="mt-2 w-full sm:w-auto">
              {status === "sending" ? "Joining…" : "Join the list"}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
