
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[#F9FAFB] px-5 py-[60px] font-[Arial,Helvetica,sans-serif] sm:px-8 sm:py-[80px] lg:px-10 xl:px-12"
    >
      {/* Decorative Pink Curve */}
      <svg
        aria-hidden="true"
        viewBox="0 0 592 270"
        fill="none"
        className="pointer-events-none absolute right-0 top-0 hidden h-auto w-[min(592px,40vw)] xl:block"
      >
        <path
          d="M7 0 C 45 120, 150 235, 310 246 C 430 254, 505 200, 560 183 C 578 177, 590 190, 592 198"
          stroke="#F6557D"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      {/* Main Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-2">

        {/* LEFT: College Image */}
        <div className="relative min-w-0">
          {/* Pink Dots */}
          <div
            aria-hidden="true"
            className="absolute -left-2 -top-[38px] hidden h-[250px] w-[250px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#F01B50_4px,transparent_4.5px)] [background-size:27px_27px] motion-reduce:animate-none md:block"
          />

          {/* Image */}
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border-l-[8px] border-brand-navy shadow-[0_30px_50px_rgba(0,33,105,0.12)] sm:rounded-[32px]">
            <Image
              src="/about.jpg"
              alt="MPS B.Ed College building"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
          </div>
        </div>

        {/* RIGHT: About Content */}
        <div className="min-w-0">
          {/* Section Label */}
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 shrink-0 bg-[#4B5563]" />

            <span className="text-[14px] font-bold uppercase tracking-[2px] text-brand-pink">
              About College
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-[40px] font-semibold leading-[1.2] text-brand-navy">
            MPS B.Ed College
          </h2>

          {/* Paragraph */}
          <p className="mt-5 max-w-[720px] text-justify text-[16px] font-normal leading-[28px] text-[#475569]">
            Established by the parent trust DERF (CT), Maharani Punam Sahi
            B.Ed College is currently in the process of being recognized by
            the NCTE. Our Chairperson, Her Highness Maharani Sahiba Smt.
            Punam Sahi, has dedicated immense effort toward shaping this
            institution into an ideal center for learning. Guided by the
            expert leadership of His Highness Maharaja Bahadur Mrigendra
            Pratap Sahi, the college is deeply grateful to receive generous
            support and benefactions from the historic royal family of Bihar.
          </p>

          {/* Read More Button */}
          <Link
            href="/about-us"
            className="group mt-7 flex h-[50px] w-[180px] shrink-0 items-center justify-between rounded-[6px] bg-brand-navy pl-4 pr-1.5 shadow-[0_6px_14px_rgba(0,33,105,0.25)] transition-colors duration-300 hover:bg-brand-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2"
          >
            <span className="text-[16px] font-bold text-white">
              Read More
            </span>

            <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[8px] bg-white/15 transition-colors duration-300 group-hover:bg-white/25">
              <FiArrowRight
                size={20}
                strokeWidth={1.5}
                className="text-white"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
