import { FiMail, FiPhone } from "react-icons/fi";
import { LuFacebook, LuInstagram } from "react-icons/lu";
import { PiXLogoLight } from "react-icons/pi";
import type { IconType } from "react-icons";

interface SocialLink {
  label: string;
  href?: string;
  Icon: IconType;
}

interface ContactItem {
  Icon: IconType;
  label: string;
  value: string;
  href: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  { label: "Facebook", Icon: LuFacebook },
  { label: "Instagram", Icon: LuInstagram },
  { label: "X (Twitter)", Icon: PiXLogoLight },
];

const CONTACTS: ContactItem[] = [
  {
    Icon: FiPhone,
    label: "Call Now!",
    value: "+91 9771438180",
    href: "tel:+919771438180",
  },
  {
    Icon: FiMail,
    label: "Email Now",
    value: "mpsbed@gmail.com",
    href: "mailto:mpsbed@gmail.com",
  },
];

export default function TopBar() {
  return (
    <div className="relative hidden h-[50px] w-full items-center overflow-hidden bg-brand-navy lg:flex">
      {/* Pink slanted background: starts at the screen edge and ends
          360px after the container's left edge (same line as the logo) */}
      <div
        aria-hidden="true"
        className="
          absolute left-0 top-0 h-full
          w-[calc((100%_-_min(100%,1600px))_/_2_+_40px_+_360px)]
          bg-brand-pink
          [clip-path:polygon(0_0,100%_0,calc(100%_-_30px)_100%,0_100%)]
          xl:w-[calc((100%_-_min(100%,1600px))_/_2_+_48px_+_360px)]
        "
      />

      {/* Shared container: same left/right edge as Navbar and sections */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1700px] items-center px-12 xl:px-12">
        {/* Left: Follow us + social icons */}
        <div className="flex items-center gap-4">
          <span className="whitespace-nowrap text-[16px] font-normal leading-none text-white">
            Follow us:-
          </span>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <span
                key={label}
                className="flex h-[20px] w-[20px] items-center justify-center text-white"
              >
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="
                      flex h-full w-full items-center justify-center
                      rounded-sm transition-all duration-300
                      hover:scale-110 hover:opacity-80
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-white
                    "
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </a>
                ) : (
                  <span
                    aria-hidden="true"
                    title={`${label} link not configured`}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Right: phone and email (right edge aligned with container) */}
        <div className="ml-auto flex h-full min-w-0 items-center justify-end">
          {CONTACTS.map(({ Icon, label, value, href }, index) => (
            <div key={label} className="flex h-full items-center">
              {/* Divider between the two contacts */}
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="h-[28px] w-px bg-white/25"
                />
              )}

              <div
                className={`flex items-center gap-2 pl-4 xl:pl-6 ${
                  index === CONTACTS.length - 1 ? "pr-0" : "pr-4 xl:pr-6"
                }`}
              >
                <Icon
                  size={20}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#F0426B]"
                  aria-hidden="true"
                />

                <div className="flex flex-col">
                  <span className="whitespace-nowrap text-[11px] font-normal leading-[14px] text-white">
                    {label}
                  </span>

                  <a
                    href={href}
                    className="
                      whitespace-nowrap text-[14px]
                      font-bold leading-[16px]
                      text-white no-underline
                      transition-colors duration-200
                      hover:text-[#F0426B]
                      focus-visible:rounded-sm
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-white
                    "
                  >
                    {value}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}