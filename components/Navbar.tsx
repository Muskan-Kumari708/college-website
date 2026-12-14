
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import type { KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";

import {
  FiChevronDown,
  FiChevronRight,
  FiHome,
  FiImage,
  FiMail,
  FiMenu,
  FiPhone,
  FiUser,
  FiX,
} from "react-icons/fi";

import {
  LuCloudDownload,
  LuFacebook,
  LuGraduationCap,
  LuInstagram,
  LuPresentation,
} from "react-icons/lu";

import { PiXLogoLight } from "react-icons/pi";

// --------------------------------------------------
// Types
// --------------------------------------------------

interface DropItem {
  label: string;
  href: string;
  Icon?: IconType;
}

interface MenuItem {
  label: string;
  href: string;
  children?: DropItem[];
}

interface MobileLink {
  label: string;
  href: string;
  Icon: IconType;
}

interface SocialLink {
  label: string;
  Icon: IconType;
}

// --------------------------------------------------
// Navigation Data
// --------------------------------------------------

const MENU: MenuItem[] = [
  { label: "Home", href: "/" },

  {
    label: "About",
    href: "#",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Infrastructure", href: "/infrastructure" },
      { label: "Mission & Vision", href: "/mission-vision" },
      { label: "Principal", href: "/principal" },
      { label: "Chairperson", href: "/chairperson" },
    ],
  },

  {
    label: "Student Corner",
    href: "#",
    children: [
      { label: "Course", href: "/course" },
      { label: "Fee Structure", href: "/fee-structure" },
    ],
  },

  { label: "Staff / Faculty", href: "/staff" },
  { label: "Apply Job", href: "/apply-job" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },

  {
    label: "Login",
    href: "#",
    children: [
      {
        label: "Student Login",
        href: "https://student.academist.app/login.aspx?ReturnUrl=%2f",
        Icon: LuGraduationCap,
      },
      {
        label: "Teacher Login",
        href: "https://portal.academist.app/Login.aspx?ReturnUrl=%2f",
        Icon: LuPresentation,
      },
    ],
  },
];

const MOBILE_MENU: MenuItem[] = MENU.filter((item) =>
  ["About", "Student Corner", "Apply Job", "Login"].includes(
    item.label
  )
);

const MOBILE_LINKS: MobileLink[] = [
  { label: "Home", href: "/", Icon: FiHome },
  { label: "Gallery", href: "/gallery", Icon: FiImage },
  { label: "Contact", href: "/contact", Icon: FiPhone },
  { label: "Staff", href: "/staff", Icon: FiUser },
];

const SOCIAL_LINKS: SocialLink[] = [
  { label: "Facebook", Icon: LuFacebook },
  { label: "Instagram", Icon: LuInstagram },
  { label: "X", Icon: PiXLogoLight },
];

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const isExternal = (href: string) => /^https?:\/\//i.test(href);

const isActivePath = (pathname: string, href: string) => {
  if (href === "/") return pathname === "/";

  return pathname === href || pathname.startsWith(`${href}/`);
};

// --------------------------------------------------
// Prospectus Button
// --------------------------------------------------

function ProspectusButton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <a
      href="/prospectus.pdf"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open college prospectus PDF in a new tab"
      className={`
        group flex h-[48px] w-[160px] shrink-0
        items-center justify-between
        rounded-[6px] bg-brand-pink
        pl-4 pr-1.5
        shadow-[0_6px_14px_rgba(240,27,80,0.30)]
        transition-colors duration-300
        hover:bg-brand-navy
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-brand-pink
        ${className}
      `}
    >
      <span className="whitespace-nowrap text-[16px] font-bold text-white">
        Prospectus
      </span>

      <span
        className="
          flex h-[36px] w-[36px] shrink-0
          items-center justify-center
          rounded-[8px] bg-brand-pink-light
          transition-colors duration-300
          group-hover:bg-white/15
        "
      >
        <LuCloudDownload
          size={22}
          strokeWidth={1.5}
          className="text-white"
          aria-hidden="true"
        />
      </span>
    </a>
  );
}

// --------------------------------------------------
// Navbar
// --------------------------------------------------

export default function Navbar() {
  const pathname = usePathname();

  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // ------------------------------------------------
  // Close Mobile Drawer
  // ------------------------------------------------

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileSub(null);
  }, []);

  // ------------------------------------------------
  // Escape Key
  // ------------------------------------------------

  useEffect(() => {
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setOpenMenu(null);

      if (mobileOpen) {
        closeMobile();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen, closeMobile]);

  // ------------------------------------------------
  // Mobile Scroll Lock & Focus
  // ------------------------------------------------

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  // ------------------------------------------------
  // Restore Focus After Drawer Closes
  // ------------------------------------------------

  const previousMobileOpen = useRef(false);

  useEffect(() => {
    if (previousMobileOpen.current && !mobileOpen) {
      menuButtonRef.current?.focus();
    }

    previousMobileOpen.current = mobileOpen;
  }, [mobileOpen]);

  // ------------------------------------------------
  // Route Change
  // ------------------------------------------------

  useEffect(() => {
    setOpenMenu(null);
    closeMobile();
  }, [pathname, closeMobile]);

  // ------------------------------------------------
  // Mobile Drawer Focus Trap
  // ------------------------------------------------

  const handleDrawerKeyDown = (
    event: KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key !== "Tab") return;

    const focusableElements =
      drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

    if (!focusableElements?.length) return;

    const firstElement = focusableElements[0];
    const lastElement =
      focusableElements[focusableElements.length - 1];

    if (
      event.shiftKey &&
      document.activeElement === firstElement
    ) {
      event.preventDefault();
      lastElement.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === lastElement
    ) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  // ------------------------------------------------
  // Toggle Mobile Menu
  // ------------------------------------------------

  const toggleMobileMenu = () => {
    setOpenMenu(null);

    if (mobileOpen) {
      closeMobile();
    } else {
      setMobileSub(null);
      setMobileOpen(true);
    }
  };

  // ------------------------------------------------
  // Desktop Dropdown Keyboard Navigation
  // ------------------------------------------------

  const handleDesktopKeyDown = (
    event: KeyboardEvent<HTMLLIElement>,
    hasChildren: boolean
  ) => {
    if (!hasChildren) return;

    if (event.key === "Escape") {
      setOpenMenu(null);
    }
  };

  // ------------------------------------------------
  // Navigation Active State
  // ------------------------------------------------

  const getActive = (href: string) => isActivePath(pathname, href);

  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  return (
    <nav
      aria-label="Main navigation"
      className="
        sticky top-0 z-50
        h-[80px] w-full
        border-b border-border-light
        bg-white
        shadow-[0_2px_6px_rgba(0,0,0,0.04)]
      "
    >
      {/* ==========================================
          NAVBAR INNER CONTAINER
      ========================================== */}

   <div
  className="
    relative mx-auto flex h-full w-full
    max-w-[1700px]
    items-center
    px-10
    xl:px-12
  "
>
        {/* Logo */}

        <Link
          href="/"
          aria-label="MPS B.Ed College home"
          onClick={() => setOpenMenu(null)}
          className="shrink-0"
        >
          <Image
            src="/logo.png"
            alt="MPS B.Ed College"
            width={255}
            height={85}
            priority
            sizes="(min-width: 1536px) 190px, (min-width: 1280px) 180px, (min-width: 1024px) 162px, 138px"
            className="
              h-[46px] w-[138px] object-contain object-left
              lg:h-[54px] lg:w-[162px]
              xl:w-[180px]
              2xl:w-[190px]
            "
          />
        </Link>

        {/* Desktop Navigation */}

        <ul
          className="
            ml-5 hidden flex-1 items-center justify-center gap-4
            lg:flex
            xl:ml-8 xl:gap-5
            2xl:ml-8 2xl:gap-6
          "
        >
          {MENU.map((item) => {
            const isOpen = openMenu === item.label;

            const childActive = item.children?.some(
              (child) =>
                !isExternal(child.href) &&
                getActive(child.href)
            );

            const active =
              (item.href !== "#" && getActive(item.href)) ||
              Boolean(childActive);

            const textClass = `
              whitespace-nowrap
              text-[15px] leading-[24px] font-normal
              transition-colors duration-200
              ${
                isOpen || active
                  ? "text-brand-pink"
                  : "text-menu-text hover:text-brand-pink"
              }
            `;

            return (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  if (item.children) setOpenMenu(item.label);
                }}
                onMouseLeave={() => {
                  if (item.children) setOpenMenu(null);
                }}
                onKeyDown={(event) =>
                  handleDesktopKeyDown(event, Boolean(item.children))
                }
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget as Node | null
                    )
                  ) {
                    setOpenMenu(null);
                  }
                }}
              >
                {item.children ? (
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenMenu(isOpen ? null : item.label)
                    }
                    className={`flex items-center ${textClass}`}
                  >
                    {item.label}

                    <FiChevronDown
                      size={14}
                      strokeWidth={2}
                      className={`
                        ml-1.5 transition-transform duration-300
                        motion-reduce:transition-none
                        ${isOpen ? "rotate-180" : ""}
                      `}
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenMenu(null)}
                    className={textClass}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Desktop Dropdown */}

                {item.children && isOpen && (
                  <div className="absolute left-0 top-full z-50 pt-2">
                    <div
                      className="
                        w-[220px] overflow-hidden
                        rounded-[10px]
                        border border-border-light
                        bg-white py-2
                        shadow-[0_10px_30px_rgba(0,0,0,0.10)]
                      "
                    >
                      {item.children.map(({ label, href, Icon }) => {
                        const childIsActive =
                          !isExternal(href) && getActive(href);

                        return (
                          <Link
                            key={label}
                            href={href}
                            target={
                              isExternal(href) ? "_blank" : undefined
                            }
                            rel={
                              isExternal(href)
                                ? "noopener noreferrer"
                                : undefined
                            }
                            aria-current={
                              childIsActive ? "page" : undefined
                            }
                            onClick={() => setOpenMenu(null)}
                            className={`
                              flex h-[40px] items-center
                              px-5 text-[14px] font-normal
                              transition-colors duration-200
                              hover:bg-brand-pink-50
                              hover:text-brand-pink
                              focus-visible:bg-brand-pink-50
                              focus-visible:text-brand-pink
                              ${
                                childIsActive
                                  ? "bg-brand-pink-50 text-brand-pink"
                                  : "text-menu-text"
                              }
                            `}
                          >
                            {Icon && (
                              <Icon
                                size={18}
                                strokeWidth={1.5}
                                className="mr-3 shrink-0"
                                aria-hidden="true"
                              />
                            )}

                            {label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Desktop Prospectus */}

        <ProspectusButton className="ml-auto hidden lg:flex" />
      </div>

      {/* ==========================================
          MOBILE DRAWER
      ========================================== */}

      {mobileOpen && (
        <div
          ref={drawerRef}
          id="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onKeyDown={handleDrawerKeyDown}
          className="
            fixed inset-0 z-[70]
            overflow-y-auto overscroll-contain
            bg-white px-4 pb-28 pt-2
            lg:hidden
          "
        >
          {/* Drawer Handle */}

          <div
            aria-hidden="true"
            className="
              mx-auto mb-4 h-[5px] w-[44px]
              rounded-full bg-[#E2E8F0]
            "
          />

          {/* Drawer Header */}

          <div
            className="
              flex h-[56px] items-center justify-between
              border-b border-border-light pb-3
            "
          >
            <Link
              href="/"
              onClick={closeMobile}
              className="shrink-0"
            >
              <Image
                src="/logo.png"
                alt="MPS B.Ed College"
                width={255}
                height={85}
                sizes="138px"
                className="h-[46px] w-[138px] object-contain"
              />
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close mobile menu"
              onClick={closeMobile}
              className="
                flex h-[40px] w-[40px]
                items-center justify-center
                rounded-full bg-[#F1F5F9]
                text-brand-navy
                transition-colors hover:bg-brand-pink-50
                focus-visible:outline-2
                focus-visible:outline-brand-pink
              "
            >
              <FiX size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Items */}

          <div className="mt-4">
            {MOBILE_MENU.map((item) => {
              const subOpen = mobileSub === item.label;

              const active = item.children?.some(
                (child) =>
                  !isExternal(child.href) && getActive(child.href)
              );

              return (
                <div
                  key={item.label}
                  className="border-b border-border-light"
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={subOpen}
                        aria-controls={`mobile-sub-${item.label
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                        onClick={() =>
                          setMobileSub(
                            subOpen ? null : item.label
                          )
                        }
                        className={`
                          flex min-h-[60px] w-full
                          items-center justify-between
                          px-3 text-[16px] font-semibold
                          transition-colors
                          hover:text-brand-pink
                          focus-visible:outline-2
                          focus-visible:outline-brand-pink
                          ${
                            active
                              ? "text-brand-pink"
                              : "text-menu-text"
                          }
                        `}
                      >
                        {item.label}

                        <span
                          className={`
                            flex h-[30px] w-[30px]
                            items-center justify-center
                            rounded-full
                            ${
                              subOpen
                                ? "bg-brand-pink text-white"
                                : "bg-[#F1F5F9] text-brand-navy"
                            }
                          `}
                        >
                          <FiChevronDown
                            size={16}
                            className={`
                              transition-transform duration-300
                              motion-reduce:transition-none
                              ${subOpen ? "rotate-180" : ""}
                            `}
                          />
                        </span>
                      </button>

                      {subOpen && (
                        <div
                          id={`mobile-sub-${item.label
                            .toLowerCase()
                            .replaceAll(" ", "-")}`}
                          className="
                            mx-3 mb-2 overflow-hidden
                            rounded-[12px]
                            border-l-2 border-brand-pink
                            bg-[#F8FAFC] py-1
                          "
                        >
                          {item.children.map(({ label, href, Icon }) => (
                            <Link
                              key={label}
                              href={href}
                              target={
                                isExternal(href) ? "_blank" : undefined
                              }
                              rel={
                                isExternal(href)
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              aria-current={
                                !isExternal(href) && getActive(href)
                                  ? "page"
                                  : undefined
                              }
                              onClick={closeMobile}
                              className="
                                flex min-h-[44px] items-center
                                px-4 text-[14px] leading-[20px]
                                text-[#475569]
                                transition-colors
                                hover:text-brand-pink
                                focus-visible:bg-brand-pink-50
                                focus-visible:outline-none
                              "
                            >
                              {Icon && (
                                <Icon
                                  size={18}
                                  className="mr-3 shrink-0"
                                  aria-hidden="true"
                                />
                              )}

                              {label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeMobile}
                      className="
                        flex min-h-[60px] items-center
                        justify-between px-3
                        text-[16px] font-semibold
                        text-menu-text
                        transition-colors hover:text-brand-pink
                      "
                    >
                      {item.label}

                      <FiChevronRight
                        size={16}
                        className="text-[#CBD5E1]"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Prospectus */}

          <ProspectusButton
            className="
              mt-6 !h-[52px] !w-full
              !justify-between !rounded-[10px]
              !px-4
            "
          />

          {/* Mobile Contact */}

          <div className="mt-6 space-y-4 px-3">
            <a
              href="tel:+919771438180"
              className="
                flex items-center gap-3
                text-brand-navy
                focus-visible:outline-2
                focus-visible:outline-brand-pink
              "
            >
              <FiPhone
                size={20}
                className="shrink-0 text-brand-pink"
                aria-hidden="true"
              />

              <span>
                <span className="block text-[12px] leading-[18px]">
                  Call Now!
                </span>

                <span className="block text-[14px] font-semibold leading-[20px]">
                  +91 9771438180
                </span>
              </span>
            </a>

            <a
              href="mailto:mpsbed@gmail.com"
              className="
                flex items-center gap-3
                text-brand-navy
                focus-visible:outline-2
                focus-visible:outline-brand-pink
              "
            >
              <FiMail
                size={20}
                className="shrink-0 text-brand-pink"
                aria-hidden="true"
              />

              <span>
                <span className="block text-[12px] leading-[18px]">
                  Email Now
                </span>

                <span className="block text-[14px] font-semibold leading-[20px]">
                  mpsbed@gmail.com
                </span>
              </span>
            </a>
          </div>

          {/* Social Icons */}

          <div className="mt-7 flex gap-3 px-3">
            {SOCIAL_LINKS.map(({ label, Icon }) => (
              <span
                key={label}
                title={`${label} profile URL not configured`}
                aria-label={label}
                className="
                  flex h-[44px] w-[44px]
                  items-center justify-center
                  rounded-full bg-brand-navy
                  text-white
                "
              >
                <Icon size={20} aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ==========================================
          MOBILE BOTTOM NAVIGATION
      ========================================== */}

      <div
        className="
          fixed inset-x-0 bottom-0 z-[60]
          grid h-[66px] grid-cols-5
          items-center
          rounded-t-[20px]
          border-t border-[#E8ECF2]
          bg-white px-2
          shadow-[0_-8px_24px_rgba(0,33,105,0.10)]
          lg:hidden
        "
      >
        {/* Home and Gallery */}

        {MOBILE_LINKS.slice(0, 2).map(
          ({ label, href, Icon }) => {
            const active = getActive(href);

            return (
              <Link
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={closeMobile}
                className={`
                  flex flex-col items-center gap-1
                  ${
                    active
                      ? "text-brand-pink"
                      : "text-brand-navy"
                  }
                `}
              >
                <span
                  className={`
                    flex h-[32px] w-[32px]
                    items-center justify-center
                    rounded-[10px]
                    ${active ? "bg-brand-pink-50" : ""}
                  `}
                >
                  <Icon size={19} strokeWidth={1.8} />
                </span>

                <span className="text-[10px] font-medium leading-[12px]">
                  {label}
                </span>
              </Link>
            );
          }
        )}

        {/* Center Menu Button */}

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu-drawer"
          onClick={toggleMobileMenu}
          className="
            relative -mt-5
            flex h-[58px] w-[58px]
            items-center justify-center
            justify-self-center
            rounded-full border-[4px] border-white
            bg-brand-pink text-white
            shadow-[0_5px_14px_rgba(240,27,80,0.35)]
            transition-transform duration-200
            active:scale-95
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-brand-pink
          "
        >
          {mobileOpen ? (
            <FiX size={23} aria-hidden="true" />
          ) : (
            <FiMenu size={23} aria-hidden="true" />
          )}
        </button>

        {/* Contact and Staff */}

        {MOBILE_LINKS.slice(2).map(
          ({ label, href, Icon }) => {
            const active = getActive(href);

            return (
              <Link
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={closeMobile}
                className={`
                  flex flex-col items-center gap-1
                  ${
                    active
                      ? "text-brand-pink"
                      : "text-brand-navy"
                  }
                `}
              >
                <span
                  className={`
                    flex h-[32px] w-[32px]
                    items-center justify-center
                    rounded-[10px]
                    ${active ? "bg-brand-pink-50" : ""}
                  `}
                >
                  <Icon size={19} strokeWidth={1.8} />
                </span>

                <span className="text-[10px] font-medium leading-[12px]">
                  {label}
                </span>
              </Link>
            );
          }
        )}
      </div>
    </nav>
  );
}
