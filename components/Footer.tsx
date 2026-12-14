"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowUp,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const FOOTER_LINKS = [
  { name: "About Us", href: "/about-us" },
  { name: "Infrastructure", href: "/infrastructure" },
  { name: "Staff / Faculty", href: "/staff" },
  { name: "Apply Job", href: "/apply-job" },
  { name: "Gallery", href: "/gallery" },
];

const SOCIAL_ICONS = [
  { name: "Facebook", Icon: FaFacebookF },
  { name: "X", Icon: FaXTwitter },
  { name: "LinkedIn", Icon: FaLinkedinIn },
  { name: "Instagram", Icon: FaInstagram },
];

// Same container as Navbar, TopBar, Hero and every section
const CONTAINER =
  "mx-auto w-full max-w-[1700px] px-5 sm:px-8 lg:px-10 xl:px-12";

export default function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="w-full font-[Arial,Helvetica,sans-serif]">
      {/* Main Footer */}
      <div
        className="relative"
        style={{
          backgroundColor: "#08266f",
          backgroundImage: `
            repeating-linear-gradient(
              145deg,
              transparent 0px,
              transparent 17px,
              rgba(255,255,255,0.035) 18px,
              transparent 20px
            ),
            radial-gradient(
              ellipse at 40% 110%,
              rgba(35,91,173,0.32),
              transparent 55%
            )
          `,
        }}
      >
        {/* Footer Container */}
        <div className={`relative ${CONTAINER} pb-[36px] pt-[48px]`}>
          {/* Back To Top (aligned to the container's right edge) */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="
              absolute right-5 top-0 z-20
              flex h-[55px] w-[55px]
              -translate-y-1/2
              items-center justify-center
              rounded-full border-[6px] border-[#08266f]
              bg-[#F01B50] text-white
              transition-colors duration-300
              hover:bg-[#d90d43]
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-white
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#08266f]
              sm:right-8 lg:right-10 xl:right-12
            "
          >
            <FaArrowUp className="text-[22px]" aria-hidden="true" />
          </button>

          {/* All Four Columns - Equal Width and Equal Gap */}
          <div
            className="
              grid grid-cols-1
              gap-x-8 gap-y-10
              md:grid-cols-2
              lg:grid-cols-4
            "
          >
            {/* About Us */}
            <div className="min-w-0">
              <h2 className="text-[24px] font-bold leading-[30px] tracking-[-0.5px] text-white">
                About Us
              </h2>

              <div className="mb-[24px] mt-[18px] h-[3px] w-[67px] bg-[#F01B50]" />

              <p className="text-justify text-[16px] font-normal leading-[28px] tracking-normal text-[#d2ddf2]">
                Maharani Punam Sahi B.Ed. College, recognized by NCTE,
                boasts well-equipped classrooms in Hathwa, North Bihar,
                supported by the Hathwa Raj family.
              </p>

              {/* Social Icons */}
              <div className="mt-[22px] flex flex-wrap items-center gap-[18px]">
                {SOCIAL_ICONS.map(({ name, Icon }) => (
                  <span
                    key={name}
                    title={`${name} profile link not configured`}
                    aria-label={`${name} social profile`}
                    className="
                      flex h-[40px] w-[40px] shrink-0
                      items-center justify-center
                      rounded-full bg-white/[0.08]
                      text-[20px] text-white
                    "
                  >
                    <Icon aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="min-w-0  lg:pl-25 ">
              <h2 className="text-[24px] font-bold leading-[30px] tracking-[-0.5px] text-white">
                Links
              </h2>

              <div className="mb-[24px] mt-[18px] h-[3px] w-[66px] bg-[#F01B50]" />

              <ul className="space-y-[14px]">
                {FOOTER_LINKS.map(({ name, href }) => (
                  <li key={name}>
                    <Link
                      href={href}
                      className="
                        inline-block text-[16px]
                        font-normal leading-[26px]
                        text-[#d2ddf2]
                        transition-colors duration-300
                        hover:text-[#F01B50]
                        focus-visible:rounded-sm
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#F01B50]
                      "
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div className="min-w-0">
              <h2 className="text-[24px] font-bold leading-[30px] tracking-[-0.5px] text-white">
                Contact Us
              </h2>

              <div className="mb-[24px] mt-[18px] h-[3px] w-[67px] bg-[#F01B50]" />

              <div className="space-y-[22px]">
                {/* Address */}
                <div className="flex items-start gap-[18px]">
                  <div
                    className="
                      flex h-[40px] w-[40px] shrink-0
                      items-center justify-center
                      rounded-full bg-[#F01B50]
                      text-[20px] text-white
                    "
                  >
                    <FaMapMarkerAlt aria-hidden="true" />
                  </div>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Maharani+Punam+Sahi+B.Ed+College+Hathwa+Gopalganj+Bihar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      min-w-0 pt-[1px]
                      text-[16px] font-normal leading-[28px]
                      text-[#d2ddf2]
                      transition-colors hover:text-white
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#F01B50]
                    "
                  >
                    MPS B.Ed. College, Ratanchak,
                    Hathwa, Gopalganj, Bihar
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-center gap-[18px]">
                  <div
                    className="
                      flex h-[40px] w-[40px] shrink-0
                      items-center justify-center
                      rounded-full bg-[#F01B50]
                      text-[20px] text-white
                    "
                  >
                    <FaEnvelope aria-hidden="true" />
                  </div>

                  <a
                    href="mailto:mpsbed@gmail.com"
                    className="
                      min-w-0 break-all
                      text-[16px] font-normal leading-[26px]
                      text-[#d2ddf2]
                      transition-colors hover:text-white
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#F01B50]
                    "
                  >
                    mpsbed@gmail.com
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-[18px]">
                  <div
                    className="
                      flex h-[40px] w-[40px] shrink-0
                      items-center justify-center
                      rounded-full bg-[#F01B50]
                      text-[20px] text-white
                    "
                  >
                    <FaPhoneAlt aria-hidden="true" />
                  </div>

                  <a
                    href="tel:+919771438180"
                    className="
                      min-w-0 text-[16px]
                      font-normal leading-[26px]
                      text-[#d2ddf2]
                      transition-colors hover:text-white
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#F01B50]
                    "
                  >
                    +91 9771438180
                  </a>
                </div>
              </div>
            </div>

            {/* Meet Us Here */}
            <div className="min-w-0">
              <h2 className="text-[24px] font-bold leading-[30px] tracking-[-0.5px] text-white">
                Meet Us Here !
              </h2>

              <div className="mb-[24px] mt-[18px] h-[3px] w-[66px] bg-[#F01B50]" />

              {/* Google Map */}
              <div
                className="
                  relative h-[160px] w-full
                  overflow-hidden rounded-[12px]
                  border border-white/20
                  sm:h-[180px]
                "
              >
                <iframe
                  title="Maharani Punam Sahi B.Ed. College Location"
                  src="https://maps.google.com/maps?q=Maharani%20Punam%20Sahi%20B.Ed%20College%20Hathwa%20Gopalganj%20Bihar&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Maharani+Punam+Sahi+B.Ed+College+Hathwa+Gopalganj+Bihar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open college location in Google Maps"
                  className="
                    absolute left-[10px] top-[10px]
                    flex items-center gap-2
                    rounded-[4px] bg-white
                    px-[12px] py-[9px]
                    text-[14px] font-semibold
                    text-[#2875cf] shadow-md
                    transition-colors hover:bg-[#f1f5f9]
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#F01B50]
                    sm:left-[12px] sm:top-[12px]
                    sm:px-[17px] sm:py-[11px]
                    sm:text-[16px]
                  "
                >
                  Maps

                  <FaExternalLinkAlt
                    className="text-[14px] sm:text-[15px]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="min-h-[55px] bg-[#F01B50] py-4 text-white">
        <div
          className={`${CONTAINER} flex flex-col items-center justify-between gap-4 lg:flex-row`}
        >
          <p className="text-center text-[16px] font-normal leading-[24px] lg:text-left">
            © 2026 MPS B.Ed College, All rights Reserved | Powered By:{" "}
            <span className="font-bold">
              Dotplus Technologies Pvt. Ltd.
            </span>
          </p>

          <div
            className="
              flex flex-wrap items-center justify-center
              gap-x-8 gap-y-3
              text-[16px] font-normal
            "
          >
            <span>Privacy Policy</span>
            <span>Terms &amp; Condition</span>
            <span>Refund Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}