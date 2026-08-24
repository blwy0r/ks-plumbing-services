"use client";

import { useId, useState } from "react";

import { ArrowIcon, PhoneIcon } from "@/components/icons";
import { formPrivacyNotice, site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Enquiries are delivered by Web3Forms, which emails them to the address
 * registered against this access key. No email address appears in the codebase,
 * because the business does not publish one.
 *
 * The request is made from the browser because Web3Forms rejects server-side
 * calls on anything below their Pro plan ("Use our API in client side"). Their
 * access keys are built for that — a key only permits submissions to the form
 * endpoint — but it does mean the key is visible in the page source. Spam is
 * handled by the honeypot below, plus Web3Forms' own filtering.
 */
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const FALLBACK_ACCESS_KEY = "f5081fe4-e3ca-4646-a120-f1d764d08640";

/*
 * Note the explicit emptiness check rather than `??`.
 *
 * A variable that is *defined but empty* — trivially created by adding the name
 * in a host's dashboard and leaving the value blank — is neither null nor
 * undefined, so `??` lets the empty string win. The build then inlines
 * `access_key: ""`, the minifier drops the unreachable fallback, and every
 * submission is rejected with no clue why. That is exactly what happened on the
 * first deployment of this site, so it is worth the extra line.
 */
const envAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
const ACCESS_KEY = envAccessKey ? envAccessKey : FALLBACK_ACCESS_KEY;

const SENT_MESSAGE =
  "Thanks — your enquiry has been sent. You will be contacted about the work you described.";

const MAX_MESSAGE_LENGTH = 4000;

function clean(value: FormDataEntryValue | null, limit = 200): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

/**
 * Enquiry form.
 *
 * Fields mirror the form the business already runs on its current site: name,
 * phone, email, location, preferred contact method and message. Only name,
 * phone and message are required — a customer with a burst pipe should not be
 * made to fill in an address before they can ask for help.
 */
export function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: a field no person can see, reach by keyboard, or have autofilled.
    // Bots that fill it are shown success so they do not learn they were caught.
    //
    // There is deliberately no "minimum fill time" check to go with this. That
    // kind of check fails closed — a genuine enquiry gets silently discarded
    // while the customer is told it was sent — which for a plumbing business
    // means a lost job and someone waiting for a call that will never come.
    if (clean(data.get("botcheck")) !== "") {
      setStatus("sent");
      setMessage(SENT_MESSAGE);
      form.reset();
      return;
    }

    const firstName = clean(data.get("firstName"), 80);
    const phone = clean(data.get("phone"), 40);
    const enquiryMessage = clean(data.get("message"), MAX_MESSAGE_LENGTH);

    if (!firstName || !phone || !enquiryMessage) {
      setStatus("error");
      setMessage(
        "Please add your name, a phone number and a short description of the work.",
      );
      return;
    }

    const name = [firstName, clean(data.get("lastName"), 80)]
      .filter(Boolean)
      .join(" ");
    const email = clean(data.get("email"), 160);
    const location = clean(data.get("location"), 160);

    if (!ACCESS_KEY) {
      console.error(
        "[enquiry] No Web3Forms access key is configured, so nothing was sent.",
      );
      setStatus("error");
      setMessage(
        `Sorry, the enquiry could not be sent. Please call ${site.phoneDisplay} instead.`,
      );
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Website enquiry — ${name}${location ? `, ${location}` : ""}`,
          from_name: `${site.name} website`,
          // Web3Forms uses this to set reply-to on the email it sends.
          ...(email ? { replyto: email } : {}),

          // Everything below is rendered into the body of the email, in order.
          Name: name,
          Phone: phone,
          Email: email || "Not given",
          Location: location || "Not given",
          "Preferred contact method": clean(data.get("preferredContact"), 40) || "Phone",
          Message: enquiryMessage,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { success?: boolean }
        | null;

      if (!response.ok || !result?.success) {
        throw new Error(`Web3Forms responded ${response.status}`);
      }

      setStatus("sent");
      setMessage(SENT_MESSAGE);
      form.reset();
    } catch (error) {
      console.error("[enquiry] Delivery failed", error);
      setStatus("error");
      setMessage(
        `Sorry, the enquiry could not be sent. Please call ${site.phoneDisplay} instead.`,
      );
    }
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={onSubmit}
      noValidate={false}
      className="rounded-xl border border-line bg-white p-6 shadow-card md:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-navy-950">
        Plumbing or heating enquiry
      </h2>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-mute">
        Tell {site.name} what you need and how to reach you.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field
          id={`${id}-first`}
          name="firstName"
          label="First name"
          autoComplete="given-name"
          required
        />
        <Field
          id={`${id}-last`}
          name="lastName"
          label="Last name"
          autoComplete="family-name"
        />
        <Field
          id={`${id}-phone`}
          name="phone"
          label="Phone number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
        />
        <Field
          id={`${id}-email`}
          name="email"
          label="Email address"
          type="email"
          inputMode="email"
          autoComplete="email"
          optionalHint
        />
        <div className="sm:col-span-2">
          <Field
            id={`${id}-location`}
            name="location"
            label="Location"
            autoComplete="address-level2"
            hint="Town or area, so the job can be placed."
            optionalHint
          />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold text-navy-950">
            Preferred contact method
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Phone", "Email", "WhatsApp"].map((option, index) => (
              <label
                key={option}
                className="cursor-pointer rounded-md px-4 py-2.5 text-[0.9375rem] text-navy-800 ring-1 ring-line transition has-checked:bg-brand-50 has-checked:font-semibold has-checked:text-brand-700 has-checked:ring-brand-600 has-focus-visible:outline has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand-500"
              >
                <input
                  type="radio"
                  name="preferredContact"
                  value={option}
                  defaultChecked={index === 0}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <label
            htmlFor={`${id}-message`}
            className="block text-sm font-semibold text-navy-950"
          >
            Message <span className="text-brand-600">*</span>
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            required
            rows={5}
            placeholder="What needs doing? For example: a leaking tap, a radiator that will not heat, or a boiler problem."
            className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3 text-[0.9375rem] text-navy-950 placeholder:text-mute transition focus:border-brand-600 focus:ring-0"
          />
        </div>
      </div>

      {/* Honeypot — hidden from people, tempting to bots. */}
      {/*
        Named `botcheck` rather than something like "company": browser autofill
        and password managers actively target company/address/name fields, and an
        autofilled honeypot would throw away a real enquiry.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
      >
        <label htmlFor={`${id}-botcheck`}>Leave this field empty</label>
        <input
          id={`${id}-botcheck`}
          name="botcheck"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
        />
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-2.5 rounded-md bg-brand-600 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send enquiry"}
          {!sending && <ArrowIcon className="size-[1.15em]" />}
        </button>

        <a
          href={site.phoneHref}
          className="inline-flex items-center justify-center gap-2.5 rounded-md px-6 py-3.5 text-base font-semibold text-navy-950 ring-1 ring-line transition hover:bg-warm"
        >
          <PhoneIcon className="size-[1.15em]" />
          Call {site.phoneDisplay}
        </a>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={`mt-5 text-[0.9375rem] leading-relaxed ${
          status === "error"
            ? "text-red-700"
            : status === "sent"
              ? "text-brand-700"
              : "sr-only"
        }`}
      >
        {message}
      </p>

      <p className="mt-7 border-t border-line pt-6 text-[0.8125rem] leading-relaxed text-mute">
        {formPrivacyNotice}
      </p>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  required = false,
  hint,
  optionalHint = false,
  ...rest
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  hint?: string;
  optionalHint?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-950">
        {label}{" "}
        {required ? (
          <span className="text-brand-600">*</span>
        ) : optionalHint ? (
          <span className="font-normal text-mute">(optional)</span>
        ) : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-describedby={hintId}
        className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3 text-[0.9375rem] text-navy-950 placeholder:text-mute transition focus:border-brand-600 focus:ring-0"
        {...rest}
      />
      {hint ? (
        <p id={hintId} className="mt-1.5 text-[0.8125rem] text-mute">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
