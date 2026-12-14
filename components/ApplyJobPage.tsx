
"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { FiSend } from "react-icons/fi";
import PageBanner from "@/components/common/PageBanner";

/* =========================
   SHARED FORM STYLES
========================= */

const INPUT_BASE =
  "w-full rounded-[14px] border border-[#E5E9F2] bg-[#F8FAFC] px-4 text-[16px] leading-[24px] text-[#334155] outline-none transition-colors duration-300 placeholder:text-[#94A3B8] focus:border-brand-navy focus:bg-white";

const INPUT = `${INPUT_BASE} h-[52px]`;

const LABEL =
  "mb-2 block text-[16px] font-bold leading-[24px] text-brand-navy";

/* =========================
   REUSABLE FORM FIELD
========================= */

function Field({
  id,
  label,
  required,
  children,
  full,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label htmlFor={id} className={LABEL}>
        {label}
        {required && (
          <span className="ml-1 text-brand-pink" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}
    </div>
  );
}

/* =========================
   MAIN PAGE
========================= */

export default function ApplyJobPage() {
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Backend/email service is not connected yet.
    setMessage(
      "The application form is ready, but online submission is not connected yet."
    );
  };

  return (
    <>
      <PageBanner title="Apply Job" />

      {/* ================= FORM SECTION ================= */}

      <section className="dots-drift relative overflow-hidden bg-[#F8FAFC] px-5 py-[60px] font-[Arial,Helvetica,sans-serif] sm:px-8 sm:py-[80px] [background-image:radial-gradient(#B4BDD6_2px,transparent_2.5px)] [background-size:60px_60px]">
        {/* Decorative background */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[120px] -right-[100px] h-[420px] w-[520px] rounded-full bg-[#fde8ee] opacity-70 blur-3xl"
        />

        {/* Form card */}

        <div className="relative mx-auto w-full max-w-[800px] overflow-hidden rounded-[20px] bg-white shadow-[0_24px_50px_rgba(0,33,105,0.10)] sm:rounded-[24px]">
          <div
            aria-hidden="true"
            className="h-[8px] w-full bg-gradient-to-r from-brand-navy to-brand-pink"
          />

          <form
            onSubmit={onSubmit}
            className="p-5 sm:p-8 xl:p-[44px]"
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">

              {/* Full Name */}

              <Field
                id="fullName"
                label="Full Name"
                required
              >
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  required
                  placeholder="Enter your full name"
                  className={INPUT}
                />
              </Field>

              {/* Guardian Name */}

              <Field
                id="guardianName"
                label="Father's / Husband's Name"
                required
              >
                <input
                  id="guardianName"
                  type="text"
                  name="guardianName"
                  autoComplete="off"
                  required
                  placeholder="Enter name"
                  className={INPUT}
                />
              </Field>

              {/* Email */}

              <Field
                id="email"
                label="Email Address"
                required
              >
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="example@domain.com"
                  className={INPUT}
                />
              </Field>

              {/* Phone */}

              <Field
                id="phone"
                label="Phone Number"
                required
              >
                <div className="flex h-[52px] items-center gap-3 rounded-[14px] border border-[#E5E9F2] bg-[#F8FAFC] px-4 transition-colors duration-300 focus-within:border-brand-navy focus-within:bg-white">
                  <span className="shrink-0 text-[16px] font-bold text-[#64748B]">
                    +91
                  </span>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel-national"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    placeholder="Phone Number"
                    onInput={(e) => {
                      e.currentTarget.value =
                        e.currentTarget.value.replace(/\D/g, "");
                    }}
                    className="h-full min-w-0 flex-1 bg-transparent text-[16px] leading-[24px] text-[#334155] outline-none placeholder:text-[#94A3B8]"
                  />
                </div>
              </Field>

              {/* Date of Birth */}

              <Field
                id="dob"
                label="Date of Birth"
                required
              >
                <input
                  id="dob"
                  type="date"
                  name="dob"
                  required
                  className={`${INPUT} [color-scheme:light]`}
                />
              </Field>

              {/* Remark */}

              <Field
                id="remark"
                label="Remark"
              >
                <input
                  id="remark"
                  type="text"
                  name="remark"
                  placeholder="Any additional notes"
                  className={INPUT}
                />
              </Field>

              {/* Address */}

              <Field
                id="address"
                label="Address"
                required
                full
              >
                <input
                  id="address"
                  type="text"
                  name="address"
                  autoComplete="street-address"
                  required
                  placeholder="Enter your full residential address"
                  className={INPUT}
                />
              </Field>
            </div>

            {/* Submit Button */}

            <div className="mt-8 flex flex-col items-end gap-4">
              <button
                type="submit"
                className="flex h-[52px] w-[150px] items-center justify-center gap-3 rounded-[12px] bg-brand-pink text-[16px] font-bold text-white shadow-[0_10px_25px_rgba(240,27,80,0.25)] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none"
              >
                Submit
                <FiSend
                  aria-hidden="true"
                  size={20}
                  strokeWidth={1.75}
                />
              </button>

              {message && (
                <p
                  role="status"
                  aria-live="polite"
                  className="max-w-full text-right text-[14px] leading-[24px] text-[#64748B]"
                >
                  {message}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
