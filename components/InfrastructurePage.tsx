
import Image from "next/image";
import PageBanner from "@/components/common/PageBanner";
import { FiCheckCircle, FiChevronDown } from "react-icons/fi";

import {
  LuCircleParking,
  LuCoffee,
  LuCreditCard,
  LuDumbbell,
  LuFlaskConical,
  LuHospital,
  LuHouse,
  LuLibraryBig,
  LuLifeBuoy,
  LuMic,
  LuMonitor,
  LuPresentation,
  LuSquareCheckBig,
  LuUsersRound,
} from "react-icons/lu";

// ==================================================
// DATA
// ==================================================

const CAMPUS_FACTS = [
  "Available land area - 4047 Sq. Meters",
  "Built-up area - 2500 Sq. Meters",
  "Floor - 2500 Sq. Meters",
  "Fire Safety Equipments",
];

const ACCORDIONS = [
  {
    title: "Classrooms",
    items: [
      "Classroom-1 : 71.5 Sq. Meters",
      "Classroom-2 : 79.3 Sq. Meters",
      "Classroom-3 : 49.71 Sq. Meters",
      "Library-cum Reading Room : 74.75 Sq. Meters",
    ],
  },
  {
    title: "Library",
    items: [
      "Number of Books in Library : 3691 Volumes",
      "Number of encyclopedias available in the library : 10",
      "Total Number of Educational Journals/Periodicals being Subscribed : 10",
    ],
  },
  {
    title: "Others",
    items: [
      "Multipurpose Hall : 270 Sq. Meters",
      "Curriculum Laboratory : No",
      "Multipurpose Playfield : 2300 Sq. Meters",
      "ICT Resource Centre : 31.00 Sq. Meters",
      "Art & Resource Centre : 19.50 Sq. Meters",
      "Health & Physical Education Resource Centre : 27.18 Sq. Meters",
    ],
  },
];

const FACILITIES = [
  { title: "Classrooms", Icon: LuPresentation },
  { title: "Parking Facility", Icon: LuCircleParking },
  { title: "Medical/Hospital", Icon: LuHospital },
  { title: "Cafeteria", Icon: LuCoffee },
  { title: "Sports", Icon: LuLifeBuoy },
  { title: "Auditorium", Icon: LuMic },
  { title: "Library", Icon: LuLibraryBig },
  { title: "Laboratories", Icon: LuFlaskConical },
  { title: "Gym", Icon: LuDumbbell },
  { title: "I.T Infrastructure", Icon: LuMonitor },
  { title: "Visitor’s Room", Icon: LuUsersRound },
  { title: "Boys Hostel", Icon: LuHouse },
  { title: "Girls Hostel", Icon: LuHouse },
  { title: "Banks/ATM", Icon: LuCreditCard },
  { title: "Separate Toilet for students", Icon: LuSquareCheckBig },
];

// ==================================================
// SHARED STYLES
// ==================================================

const CONTAINER = "relative z-10 mx-auto w-full max-w-[1600px]";

const SECTION_LABEL =
  "text-[14px] font-bold uppercase leading-[22px] tracking-[2.5px] text-brand-pink sm:text-[16px] sm:leading-[26px] sm:tracking-[3px]";

const SECTION_HEADING = "text-[40px] font-semibold leading-[1.2] text-brand-navy";

const BODY_TEXT =
  "text-[16px] font-normal leading-[28px] text-[#536176]";

const CARD_HEADING =
  "text-[16px] font-bold leading-[26px] text-brand-navy";

// ==================================================
// SHARED SECTION LABEL
// ==================================================

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-4 sm:gap-5">
      <span className={SECTION_LABEL}>{children}</span>
      <span className="h-[2px] w-[60px] shrink-0 bg-brand-pink sm:w-[72px]" />
    </div>
  );
}

// ==================================================
// CAMPUS INTRODUCTION
// ==================================================

function CampusIntroduction() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-[60px] sm:py-[80px] md:px-8 xl:px-12">
      {/* Decorative Pattern */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3%] top-[60px] hidden h-[300px] w-[340px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#9AAACB_2px,transparent_2.5px)] [background-size:30px_30px] motion-reduce:animate-none lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[140px] -left-[120px] h-[380px] w-[480px] rounded-full bg-[#fff4f7] blur-3xl"
      />

      <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-16`}>
        {/* Campus Information */}

        <div className="order-2 min-w-0 lg:order-1">
          <SectionLabel>Campus and Infrastructure</SectionLabel>

          <p className={`${BODY_TEXT} max-w-[680px] text-justify`}>
            The classrooms of Maharani Punam Sahi Bed College at Hathwa are
            very well-ventilated, spacious and fully equipped with the latest
            facilities and apparatuses.
          </p>

          <ul className="mt-8 grid w-full max-w-[520px] grid-cols-1 gap-4">
            {CAMPUS_FACTS.map((fact) => (
              <li
                key={fact}
                className="flex min-h-[62px] items-center gap-3 rounded-[16px] bg-[#F7F9FC] px-4 py-3 text-[16px] font-bold leading-[24px] text-brand-navy"
              >
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#fff0f3] text-brand-pink">
                  <FiCheckCircle size={22} strokeWidth={2} aria-hidden="true" />
                </span>

                <span className="min-w-0">{fact}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Overlapping Campus Images */}

        <div className="relative order-1 mx-auto w-full max-w-[690px] pb-8 pr-6 sm:pr-8 lg:order-2 lg:ml-auto lg:pr-[18px]">
          {/* Decorative Circle */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[10px] -left-[20px] h-[130px] w-[130px] rounded-full border-[4px] border-[#F9CBD6] sm:-left-[35px] sm:h-[174px] sm:w-[174px]"
          />

          {/* Main Image */}

          <div className="group relative aspect-square w-full overflow-hidden rounded-[24px] shadow-[0_24px_50px_rgba(0,33,105,0.14)] sm:rounded-[30px] lg:aspect-[1.1] lg:w-[73.4%]">
            <Image
              src="/building-2.jpg"
              alt="Maharani Punam Sahi B.Ed. College campus building"
              width={900}
              height={650}
              priority
              className="h-full w-full rounded-[20px] object-cover"
              sizes="(min-width: 1024px) 34vw, (min-width: 640px) 85vw, 100vw"
            />
          </div>

          {/* Secondary Image */}

          <div className="group relative ml-auto mt-5 aspect-square w-full overflow-hidden rounded-[22px] border-[7px] border-white shadow-[0_24px_50px_rgba(0,33,105,0.18)] sm:mt-6 sm:rounded-[28px] sm:border-[9px] lg:-mt-[28.3%] lg:aspect-[1.14] lg:w-[67.7%]">
            <Image
              src="/hero-1.jpg"
              alt="College grounds and campus building"
              fill
              sizes="(min-width: 1024px) 31vw, (min-width: 640px) 65vw, 75vw"
              className="object-cover object-[center_30%] transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================================================
// INFRASTRUCTURE ACCORDION
// ==================================================

function FacilityAccordion() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5F7FB] px-5 py-[60px] sm:py-[80px] md:px-8 xl:px-12">
      {/* Decorative Pattern */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[49px] top-[43px] hidden h-[280px] w-[320px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#F01B50_2px,transparent_2.5px)] [background-size:26px_26px] motion-reduce:animate-none md:block"
      />

      <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-2 lg:items-start lg:gap-12 xl:gap-16`}>
        {/* Infrastructure Image */}

        <div className="relative mx-auto w-full max-w-[680px] lg:ml-0 lg:w-[96%]">
          <div
            aria-hidden="true"
            className="absolute -left-3 top-5 h-full w-full rounded-[30px] bg-[#E3E7F0] sm:-left-10 sm:top-10"
          />

          <div className="group relative aspect-[5/4] w-full overflow-hidden rounded-[26px] shadow-[0_24px_50px_rgba(0,33,105,0.14)] sm:rounded-[32px]">
            <Image
              src="/about.jpg"
              alt="College campus building"
              fill
              sizes="(min-width: 1024px) 46vw, (min-width: 640px) 85vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </div>

        {/* Infrastructure Details */}

        <div className="min-w-0 space-y-3">
          {ACCORDIONS.map(({ title, items }, index) => (
            <details
              key={title}
              name="infrastructure-facilities"
              open={index === 0}
              className="group rounded-[18px] border border-[#DCE3EF] bg-white shadow-[0_8px_20px_rgba(0,33,105,0.06)]"
            >
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-4 rounded-[18px] px-4 py-3 marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink sm:min-h-[80px] sm:px-5 [&::-webkit-details-marker]:hidden">
                <span className={`${CARD_HEADING} transition-colors duration-300 group-open:text-brand-pink`}>
                  {title}
                </span>

                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#F7F9FC] text-[#8CA0C3] transition-all duration-300 group-open:rotate-180 group-open:bg-[#fff0f3] group-open:text-brand-pink motion-reduce:transition-none sm:h-[40px] sm:w-[40px]">
                  <FiChevronDown size={18} strokeWidth={2.5} aria-hidden="true" />
                </span>
              </summary>

              <ul className="space-y-2 border-t border-[#EEF1F6] px-4 py-3 sm:px-5 sm:py-4">
                {items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[16px] font-normal leading-[28px] text-[#58677F]"
                  >
                    <FiCheckCircle
                      size={18}
                      aria-hidden="true"
                      className="mt-[5px] shrink-0 text-[#758BB8]"
                    />

                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================================================
// FACILITIES GRID
// ==================================================

function FacilitiesGrid() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-[60px] sm:py-[80px] md:px-8 xl:px-12">
      {/* Decorative Pattern */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#9AAACB_1.7px,transparent_2px)] [background-size:38px_38px] motion-reduce:animate-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-[360px] w-[420px] rounded-full bg-[#fff4f7] blur-3xl"
      />

      <div className={CONTAINER}>
        <SectionLabel>More Facilities</SectionLabel>

        <h2 className={`${SECTION_HEADING} mb-10 max-w-[1200px] sm:mb-12`}>
          Following Facilities are Available in the Institution
        </h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {FACILITIES.map(({ title, Icon }) => (
            <article
              key={title}
              className="group relative flex min-h-[150px] flex-col items-center justify-center overflow-hidden rounded-[22px] border border-[#EDF1F7] bg-white px-3 py-5 text-center shadow-[0_10px_22px_rgba(0,33,105,0.07)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-[#D4DCEC] hover:shadow-[0_18px_36px_rgba(0,33,105,0.16)] motion-reduce:transform-none motion-reduce:transition-none sm:min-h-[165px] sm:px-4 sm:py-6"
            >
              {/* Top Accent */}

              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-[6px] w-full bg-transparent transition-colors duration-300 group-hover:bg-brand-pink motion-reduce:transition-none"
              />

              {/* Facility Icon */}

              <span className="mb-3 flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-full bg-[#F7F9FC] text-brand-navy transition-colors duration-300 group-hover:bg-brand-pink group-hover:text-white motion-reduce:transition-none">
                <Icon size={38} strokeWidth={2} aria-hidden="true" />
              </span>

              {/* Facility Name */}

              <h3 className="text-center text-[16px] font-bold leading-[26px] text-brand-navy transition-colors duration-300 group-hover:text-brand-pink motion-reduce:transition-none">
                {title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================================================
// INFRASTRUCTURE PAGE
// ==================================================

export default function Infrastructure() {
  return (
    <>
      <PageBanner title="Infrastructure" />

      <main>
        <CampusIntroduction />
        <FacilityAccordion />
        <FacilitiesGrid />
      </main>
    </>
  );
}
