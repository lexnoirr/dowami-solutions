
"use client";

import { FormEvent, useState } from "react";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = data.get("name");
    const business = data.get("business");
    const phone = data.get("phone");
    const email = data.get("email");
    const website = data.get("website");
    const budget = data.get("budget");
    const details = data.get("details");

    const message = `
NEW WEBSITE ENQUIRY
-------------------------
Customer name: ${name}
Business name: ${business}
Phone number: ${phone}
Email: ${email}
Website required: ${website}
Budget: ${budget}

Project details:
${details}

Sent through Dowami Solutions website.
    `.trim();

    const url = `https://wa.me/254112609767?text=${encodeURIComponent(message)}`;

    const newWindow = window.open(url, "_blank");

    if (!newWindow) {
      window.location.href = url;
    }

    setSubmitted(true);
    form.reset();
  }

  const fieldClass =
    "w-full rounded-lg border border-white/10 bg-[#0B1220] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-orange-500";

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111C2D] p-7 sm:p-9">
      <h3 className="text-2xl font-bold">Request a website quote</h3>

      <p className="mt-3 text-sm leading-6 text-slate-400">
        Tell us about your project. We&apos;ll receive your enquiry through WhatsApp
        and get back to you.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-300">
            Your full name *
          </label>
          <input
            name="name"
            required
            placeholder="Enter your name"
            className={fieldClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-300">
            Business name *
          </label>
          <input
            name="business"
            required
            placeholder="Your company or business"
            className={fieldClass}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Phone number *
            </label>
            <input
              name="phone"
              type="tel"
              required
              placeholder="07XXXXXXXX"
              className={fieldClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Email address
            </label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-300">
            What type of website do you need? *
          </label>
         
<select
  name="website"
  required
  defaultValue=""
  className={fieldClass}
>
  <option value="" disabled>Select website type</option>

  <option>Business website</option>
  <option>E-commerce website</option>
  <option>School website</option>
  <option>Hotel or restaurant website</option>
  <option>Real estate website</option>
  <option>Tour and travel website</option>
  <option>Website redesign</option>

  <option>Blockchain / Web3 website</option>
  <option>Cryptocurrency platform</option>
  <option>Forex trading website</option>
  <option>Betting and gaming website</option>
  <option>Trading platform</option>

  <option>Portfolio website</option>
  <option>Church website</option>
  <option>Hospital or clinic website</option>
  <option>Other</option>
</select>

        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-300">
            Estimated budget *
          </label>
          <select
            name="budget"
            required
            defaultValue=""
            className={fieldClass}
          >
            <option value="" disabled>Select your budget</option>
            <option>KSh 10,000 – 15,000</option>
            <option>KSh 15,000 – 25,000</option>
            <option>KSh 25,000 – 40,000</option>
            <option>KSh 40,000 – 60,000</option>
            <option>KSh 60,000 and above</option>
            <option>Not sure yet</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-300">
            Tell us about your project *
          </label>
          <textarea
            name="details"
            required
            rows={4}
            placeholder="Describe your business and the features you need..."
            className={fieldClass}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-orange-500 px-6 py-4 font-bold text-white transition hover:bg-orange-600"
        >
          Send Quotation Request →
        </button>

        {submitted && (
          <p className="text-sm text-green-400">
            Your enquiry is being opened in WhatsApp. Please send the
            pre-filled message there to complete your request.
          </p>
        )}

        <p className="text-center text-xs leading-5 text-slate-500">
          Your information will be used to respond to your website enquiry.
        </p>
      </form>
    </div>
  );
}
