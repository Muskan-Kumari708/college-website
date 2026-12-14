"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  FiArrowRight,
  FiMail,
  FiMapPin,
  FiPhoneCall,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import PageBanner from "@/components/common/PageBanner";

interface InfoCard {
  title: string;
  text: string;
  Icon: IconType;
  href: string;
  external?: boolean;
}

const INFO: InfoCard[] = [
  {
    title: "Location",
    text: "MPS B.Ed College, Ratanchak, Hathwa, Gopalganj, Bihar",
    Icon: FiMapPin,
    href: "https://www.google.com/maps/search/?api=1&query=MPS+B.Ed+College%2C+Ratanchak%2C+Hathwa%2C+Gopalganj%2C+Bihar",
    external: true,
  },
  {
    title: "Email Address",
    text: "mpsbed@gmail.com",
    Icon: FiMail,
    href: "mailto:mpsbed@gmail.com",
  },
  {
    title: "Phone No",
    text: "+91 9771438180",
    Icon: FiPhoneCall,
    href: "tel:+919771438180",
  },
];

const FIELD =
  "w-full rounded-[14px] border border-[#E5E9F2] bg-white px-4 text-[16px] leading-[24px] text-[#334155] outline-none transition-colors duration-200 placeholder:text-[#94A3B8] focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/10";

const FIELD_H = "h-[54px]";

const LABEL = "sr-only";

export default function ContactPage() {
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setFormNotice(
      "Your form is ready, but online submission is not available yet. Please contact us using the email address or phone number provided."
    );
  };

  return (
    <>
      {/* ================= SHARED BANNER ================= */}
      <PageBanner title="Contact Us" />

      {/* ================= CONTACT SECTION ================= */}
      <section
        className="
          dots-drift relative overflow-hidden bg-[#F8FAFC]
          px-5 py-[60px]
          [background-image:radial-gradient(#B4BDD6_2px,transparent_2.5px)]
          [background-size:60px_60px]
          md:px-8 md:py-[80px]
        "
      >
        {/* Decorative pink glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -bottom-[120px] -left-[120px]
            h-[380px] w-[480px] rounded-full
            bg-[#FDE8EE] opacity-70 blur-3xl
          "
        />

        <div
          className="
            relative mx-auto grid w-full max-w-[1400px]
            items-start gap-10
            lg:grid-cols-2 lg:gap-12
            xl:gap-14
          "
        >
          {/* ================= LEFT CONTENT ================= */}
          <div className="w-full min-w-0">
            <div className="flex items-center">
              <span
                className="
                  text-[14px] font-bold uppercase
                  tracking-[2px] text-brand-pink
                  md:text-[16px] md:tracking-[3px]
                "
              >
                Get in Touch
              </span>

              <span
                aria-hidden="true"
                className="ml-5 hidden h-[2px] w-[48px] bg-brand-pink sm:block "
              />
            </div>

            <h2
              className=
  "text-[40px] font-semibold leading-[1.2] text-brand-navy pt-6"
  
            >
              Don&rsquo;t hesitate to contact us
            </h2>

            {/* Contact information cards */}
            <div className="mt-8 flex flex-col gap-4">
              {INFO.map(({ title, text, Icon, href, external }) => (
                <div
                  key={title}
                  className="
                    flex min-w-0 items-center gap-4
                    rounded-[18px] border border-[#E5E9F2]
                    bg-white px-5 py-5
                    shadow-[0_10px_30px_rgba(0,33,105,0.06)]
                    transition-all duration-300 ease-in-out
                    hover:scale-[1.03]
                    hover:border-[#F5B5C5]
                    hover:shadow-[0_18px_36px_rgba(0,33,105,0.13)]
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                    md:gap-5 md:px-6
                  "
                >
                  {/* Icon */}
                  <span
                    aria-hidden="true"
                    className="
                      flex h-[52px] w-[52px] shrink-0
                      items-center justify-center rounded-full
                      bg-brand-pink text-white
                      shadow-[0_8px_18px_rgba(240,27,80,0.22)]
                      md:h-[56px] md:w-[56px]
                    "
                  >
                    <Icon strokeWidth={1.75} className="size-6" />
                  </span>

                  {/* Contact text */}
                  <div className="min-w-0">
                    <h3
                      className="
                        text-[16px] font-bold leading-[24px]
                        text-brand-navy
                      "
                    >
                      {title}
                    </h3>

                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="
                        mt-1 inline-block max-w-full
                        break-words text-[16px] font-normal
                        leading-[26px] text-[#475569]
                        transition-colors duration-200
                        hover:text-brand-pink
                        focus-visible:rounded-sm
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-brand-navy
                      "
                    >
                      {text}
                      <span className="sr-only">
                        {external ? " (opens in a new tab)" : ""}
                      </span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT: FORM CARD ================= */}
          <div
            className="
              w-full min-w-0 rounded-[24px]
              border border-[#E5E9F2] bg-white
              p-5 shadow-[0_20px_50px_rgba(0,33,105,0.08)]
              sm:p-6 md:p-7
              lg:justify-self-end lg:max-w-[680px]
              xl:rounded-[28px]
            "
          >
            <h3
              className=
  "text-[30px] font-semibold leading-[1.2] text-brand-navy"
  
            >
              Send us Message
            </h3>

            <form
              onSubmit={onSubmit}
              className="mt-6 flex flex-col gap-4 md:gap-5"
            >
              {/* Name and Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5">
                <div>
                  <label htmlFor="fullName" className={LABEL}>
                    Full Name
                  </label>

                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    required
                    autoComplete="name"
                    placeholder="Full Name*"
                    className={`${FIELD} ${FIELD_H}`}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className={LABEL}>
                    Phone Number
                  </label>

                  <div
                    className="
                      flex h-[54px] items-center gap-3
                      rounded-[14px] border border-[#E5E9F2]
                      bg-white px-4
                      transition-colors duration-200
                      focus-within:border-brand-navy
                      focus-within:ring-2
                      focus-within:ring-brand-navy/10
                    "
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-[16px] font-bold text-[#64748B]"
                    >
                      +91
                    </span>

                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      required
                      autoComplete="tel-national"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      placeholder="Phone Number*"
                      aria-describedby="phone-help"
                      onInput={(e) => {
                        e.currentTarget.value =
                          e.currentTarget.value.replace(/\D/g, "");
                      }}
                      className="
                        h-full min-w-0 flex-1
                        bg-transparent text-[16px]
                        leading-[24px] text-[#334155]
                        outline-none
                        placeholder:text-[#94A3B8]
                      "
                    />
                  </div>

                  <span id="phone-help" className="sr-only">
                    Enter your 10-digit mobile number.
                  </span>
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className={LABEL}>
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="Email address*"
                  className={`${FIELD} ${FIELD_H}`}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className={LABEL}>
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Write message*"
                  className="
                    h-[110px] w-full resize-y
                    rounded-[14px] border border-[#E5E9F2]
                    bg-white px-4 py-3
                    text-[16px] leading-[28px]
                    text-[#334155] outline-none
                    transition-colors duration-200
                    placeholder:text-[#94A3B8]
                    focus:border-brand-navy
                    focus:ring-2 focus:ring-brand-navy/10
                    md:h-[160px]
                  "
                />
              </div>

              {/* Submit button and status */}
              <div className="flex flex-col items-start gap-4">
                <button
                  type="submit"
                  className="
                    inline-flex min-h-[48px] w-[170px]
                    items-center justify-center gap-2
                    rounded-[10px] bg-brand-pink
                    px-3 text-[16px] font-bold text-white
                    shadow-[0_6px_16px_rgba(240,27,80,0.22)]
                    transition-colors duration-200
                    hover:bg-[#D91648]
                    active:bg-[#C91442]
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-brand-pink
                    focus-visible:ring-offset-2
                  "
                >
                  Send Message
                  <FiArrowRight size={18} aria-hidden="true" />
                </button>

                {formNotice && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="
                      max-w-full rounded-[10px]
                      border border-[#FDE2A7]
                      bg-[#FFFBEB] px-4 py-3
                      text-[14px] leading-[22px]
                      text-[#92400E]
                    "
                  >
                    {formNotice}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}