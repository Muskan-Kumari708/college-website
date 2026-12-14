
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const SLIDES = [
  { src: "/hero-1.jpg", alt: "College event 1" },
  { src: "/hero-2.jpg", alt: "College event 2" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Automatic slide change every 6 seconds
  useEffect(() => {
    const id = window.setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, 6000);

    return () => window.clearInterval(id);
  }, []);

  // Previous slide
  const prev = () => {
    setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  };

  // Next slide
  const next = () => {
    setCurrent((c) => (c + 1) % SLIDES.length);
  };

  return (
    <section
      className="
        relative isolate
        h-[480px] min-h-[480px] max-h-[480px]
        w-full overflow-hidden
        bg-[#1a1030]

        sm:h-[500px]
        sm:min-h-[500px]
        sm:max-h-[500px]

        md:h-[520px]
        md:min-h-[520px]
        md:max-h-[520px]

        lg:h-[520px]
        lg:min-h-[500px]
        lg:max-h-[550px]

        2xl:h-[500px]
        2xl:min-h-[500px]
        2xl:max-h-[500px]
      "
      aria-label="College introduction"
    >
      {/* Background Images */}
      {SLIDES.map((slide, index) => (
        <div
          key={slide.src}
          className={`
            absolute inset-0
            overflow-hidden
            transition-opacity duration-1000
            motion-reduce:transition-none
            ${
              index === current
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }
          `}
          aria-hidden={index !== current}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className={`
              hero-image object-cover object-center
              transition-transform duration-[7000ms] ease-linear
              motion-reduce:transition-none
              ${
                index === current
                  ? "scale-[1.12]"
                  : "scale-100"
              }
            `}
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[rgba(20,10,40,0.55)]"
      />

      {/* Main Content */}
      <div
        className="
          relative z-10
          mx-auto flex
          h-full w-full max-w-[1700px]
          flex-col justify-center
          px-5 py-10
          sm:px-8 sm:py-12
          lg:px-10 lg:py-12
          xl:px-12
        "
      >
        {/* Welcome Text */}
        <div
          className="
            hero-text mb-5
            flex items-center gap-4
            [animation-delay:0.2s]
          "
        >
          <span
            className="
              whitespace-nowrap
              text-[14px] font-semibold
              uppercase tracking-[2px]
              text-[#F01B50]
              sm:text-[16px]
            "
          >
            Welcome to MPS B.Ed College
          </span>

          <span
            aria-hidden="true"
            className="
              hidden h-[3px] w-[70px]
              bg-[#F01B50]
              sm:block lg:w-[90px]
            "
          />
        </div>

        {/* Main Heading */}
        <h1
          className="
            hero-text
            w-full max-w-[1050px]
            text-[36px] font-extrabold
            leading-[1.15]
            text-white
            [animation-delay:0.4s]
            [text-shadow:0_4px_12px_rgba(0,0,0,0.35)]
            sm:text-[48px]
            lg:text-[56px]
          "
        >
          Empowering Minds,
          <br className="hidden sm:block" />
          {" "}Transforming Futures
        </h1>

        {/* Learn More Button - Reduced Size */}
        <Link
          href="/about-us"
          className="
            hero-text group mt-7
            flex h-[46px] w-[160px]
            shrink-0 items-center justify-between
            rounded-[6px]
            bg-[#F01B50]
            px-4
            shadow-[0_8px_24px_rgba(240,27,80,0.35)]
            transition-all duration-300
            [animation-delay:0.6s]
            hover:bg-white
            hover:shadow-[0_10px_30px_rgba(240,27,80,0.35)]
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-white
            sm:mt-8 sm:h-[48px] sm:w-[170px] sm:px-4
            lg:mt-10 lg:h-[50px] lg:w-[180px]
            motion-reduce:transition-none
          "
        >
          <span
            className="
              text-[16px] font-bold
              text-white
              transition-colors duration-300
              group-hover:text-[#002169]
            "
          >
            Learn More
          </span>

          <span
            aria-hidden="true"
            className="
              flex h-8 w-8
              items-center justify-center
              rounded-full
              bg-white/20
              text-white
              transition-colors duration-300
              group-hover:bg-[#E6E8F2]
              group-hover:text-[#002169]
            "
          >
            <FiArrowRight size={17} />
          </span>
        </Link>
      </div>

      {/* Previous Arrow */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={prev}
        className="
          absolute left-5 top-1/2 z-20
          hidden h-12 w-12
          -translate-y-1/2
          items-center justify-center
          rounded-full
          border border-white/30
          bg-black/35
          text-white
          transition-colors duration-300
          hover:bg-[#F01B50]
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-white
          md:flex
          lg:left-8
          motion-reduce:transition-none
        "
      >
        <FiChevronLeft size={20} aria-hidden="true" />
      </button>

      {/* Next Arrow */}
      <button
        type="button"
        aria-label="Next slide"
        onClick={next}
        className="
          absolute right-5 top-1/2 z-20
          hidden h-12 w-12
          -translate-y-1/2
          items-center justify-center
          rounded-full
          border border-white/30
          bg-black/35
          text-white
          transition-colors duration-300
          hover:bg-[#F01B50]
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-white
          md:flex
          lg:right-8
          motion-reduce:transition-none
        "
      >
        <FiChevronRight size={20} aria-hidden="true" />
      </button>

      {/* Slider Dots */}
      <div
        className="
          absolute bottom-6 left-6 z-20
          flex items-center gap-2
          md:bottom-10 md:left-1/2
          md:-translate-x-1/2
        "
        role="group"
        aria-label="Choose hero slide"
      >
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
            className={`
              h-[10px] rounded-full
              transition-all duration-300
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-white
              md:h-[12px]
              ${
                i === current
                  ? "w-8 bg-[#F01B50] md:w-12"
                  : "w-[10px] bg-[#9CA3AF] md:w-3"
              }
              motion-reduce:transition-none
            `}
          />
        ))}
      </div>
    </section>
  );
}
