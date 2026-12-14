
import PageBanner from "@/components/common/PageBanner";
import {
  FiEye,
  FiTarget,
  FiStar,
} from "react-icons/fi";

// ==================================================
// SHARED STYLES
// ==================================================

const SECTION_LABEL =
  "text-[14px] font-bold uppercase leading-[22px] tracking-[2.5px] text-brand-pink sm:text-[16px] sm:leading-[26px] sm:tracking-[3px]";

const SECTION_HEADING ="text-[40px] font-semibold leading-[1.2] text-brand-navy"

const BODY_TEXT =
  "text-[16px] font-normal leading-[28px] text-[#536176]";

const CARD_HEADING =
  "text-[16px] font-bold leading-[26px] text-brand-navy";

// ==================================================
// MISSION, VISION AND OBJECTIVES DATA
// ==================================================

const CARDS = [
  {
    title: "Our Mission",
    Icon: FiTarget,
    description:
      "To provide quality teacher education and develop competent, committed and professionally skilled teachers who can contribute positively to society and the education system.",
  },
  {
    title: "Our Vision",
    Icon: FiEye,
    description:
      "To become a centre of excellence in teacher education by promoting knowledge, values, creativity and professional development among future educators.",
  },
  {
    title: "Our Objectives",
    Icon: FiStar,
    description:
      "To develop teaching skills, professional ethics, social responsibility and a lifelong learning attitude among prospective teachers through meaningful educational experiences.",
  },
];

// ==================================================
// SECTION LABEL
// ==================================================

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="mb-5 flex items-center gap-5">
      <span className={SECTION_LABEL}>{children}</span>

      <span className="h-[2px] w-[60px] shrink-0 bg-brand-pink sm:w-[72px]" />
    </div>
  );
}

// ==================================================
// MISSION, VISION AND OBJECTIVES CARDS
// ==================================================

function MissionVisionCards() {
  return (
    <section className="relative overflow-hidden bg-[#F9FAFB] px-5 py-[60px] font-[Arial,Helvetica,sans-serif] sm:py-[80px] md:px-8 xl:px-12">
      {/* Dotted Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3%] top-[60px] hidden h-[300px] w-[340px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#9AAACB_2px,transparent_2.5px)] [background-size:30px_30px] motion-reduce:animate-none lg:block"
      />

      {/* Pink Background Shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[140px] -left-[120px] h-[380px] w-[480px] rounded-full bg-[#fff0f3] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        {/* Section Introduction */}
        <div className="mb-12 max-w-[850px]">
          <SectionLabel>Our Purpose</SectionLabel>

          <h2 className={SECTION_HEADING}>
            Our Mission, Vision &amp; Objectives
          </h2>

          <p className={`${BODY_TEXT} mt-5`}>
            We are committed to promoting quality teacher education,
            professional development and meaningful learning experiences.
          </p>
        </div>

        {/* Mission, Vision and Objectives Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map(({ title, Icon, description }) => (
            <article
              key={title}
              className="group relative flex min-h-[310px] flex-col items-center rounded-[22px] border border-[#E8EDF5] bg-white px-6 py-9 text-center shadow-[0_10px_30px_rgba(0,33,105,0.07)] transition-all duration-300 ease-in-out hover:scale-[1.03] hover:border-[#F5B5C5] hover:shadow-[0_18px_38px_rgba(0,33,105,0.13)] motion-reduce:transform-none motion-reduce:transition-none motion-reduce:hover:scale-100"
            >
              {/* Icon */}
              <span className="mb-6 flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full bg-[#FFF0F3] text-brand-pink transition-colors duration-300 group-hover:bg-brand-pink group-hover:text-white motion-reduce:transition-none">
                <Icon
                  size={36}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>

              {/* Card Heading */}
              <h3
                className={`${CARD_HEADING} mb-4 transition-colors duration-300 group-hover:text-brand-pink motion-reduce:transition-none`}
              >
                {title}
              </h3>

              {/* Card Description */}
              <p className={`${BODY_TEXT} text-justify`}>
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================================================
// MISSION & VISION PAGE
// ==================================================

export default function MissionVisionPage() {
  return (
    <>
      <PageBanner title="Mission & Vision" />

      <main>
        <MissionVisionCards />
      </main>
    </>
  );
}
