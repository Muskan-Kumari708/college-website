
import Image from "next/image";
import PageBanner from "@/components/common/PageBanner";

const COLLEGE_PARAGRAPHS = [
  "Maharani Punam Sahi B.Ed College has been established by the parent trust DERF (CT) and is under process of recognition by the NCTE. The Chairperson, Her Highness Maharani Sahiba Smt. Punam Sahi, has put every single drop of her effort into the making of an institution an ideal one. Running under the expert direction and leadership of His Highness Maharaja Bahadur Mrigendra Pratap Sahi, the institution receives, with earnest gratefulness, bountiful benefactions from the ancient royal family of Bihar, the Hathwa Raj family.",
  "The classrooms of Maharani Punam Sahi B.Ed College at Hathwa are very well-ventilated, spacious and fully equipped with the latest facilities and apparatuses.",
  "Very often regarded as the pride of North Bihar, the school at Hathwa is well connected by train and road to other parts of India. It is just 20 kilometers away from the East & West corridor which passes through the district headquarters at Gopalganj, and is a half-an-hour drive from Siwan Junction railway station on Chapra-Gorakhpur section of the East-Central Railway. The nearest Airport is Patna Airport which is located at a distance of 175 kilometers from Hathwa.",
];

const TRUST_PARAGRAPHS = [
  "We, at Diksha Educational Research Foundation Charitable Trust, strive to assist the needy ones in every possible way; as a result, we award scholarships and suggest other means for the advancement of the talented individuals who are financially not robust and belong to the weaker sections of the society.",
  "Furthermore, we provide medical assistance to handicapped or otherwise incapable people and financially aid the poor if needed. We even aim to establish, provide, maintain, and conduct or otherwise subsidize research laboratories and experimental workshops for scientific and technical researches and tests as well as promotion of studies in such fields.",
];

const SECTION_LABEL =
  "text-[14px] font-bold uppercase leading-[22px] tracking-[2.5px] text-brand-pink sm:text-[16px] sm:leading-[26px] sm:tracking-[3px]";

const SECTION_HEADING =
  "text-[40px] font-semibold leading-[1.2] text-brand-navy";

const PARAGRAPH =
  "text-[16px] font-normal leading-[28px] text-[#536176] text-justify";

// ==================================================
// SECTION LABEL
// ==================================================

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="mb-5 flex items-center gap-5">
      <span className={SECTION_LABEL}>{children}</span>
      <span className="h-[2px] w-[54px] shrink-0 bg-brand-pink sm:w-[72px]" />
    </div>
  );
}

// ==================================================
// COLLEGE INTRODUCTION
// ==================================================

function CollegeIntroduction() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-[60px] sm:py-[80px] md:px-8 xl:px-12">
      {/* Decorative Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[48px] hidden h-[250px] w-[280px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#9AAACB_2px,transparent_2.5px)] [--dots-step:23px] [background-size:23px_23px] motion-reduce:animate-none lg:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        {/* College Information */}
        <div className="min-w-0">
          <SectionLabel>About</SectionLabel>

          <h2
            className={`${SECTION_HEADING} whitespace-nowrap text-[clamp(21px,3.2vw,40px)]`}
          >
            Maharani Punam Sahi
          </h2>

          <div className="mt-7 space-y-4 sm:mt-8">
            {COLLEGE_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph} className={PARAGRAPH}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* College Image */}
        <div className="relative min-w-0">
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-5 h-full w-full rounded-[28px] bg-[#E8ECF5] sm:-bottom-7 sm:-right-7 sm:rounded-[36px]"
          />

          <div className="group relative aspect-[3/2] w-full overflow-hidden rounded-[24px] shadow-[0_24px_50px_rgba(0,33,105,0.14)] sm:rounded-[32px]">
            <Image
              src="/about.jpg"
              alt="Maharani Punam Sahi B.Ed College campus"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================================================
// TRUST SECTION
// ==================================================

function TrustSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5F7FB] px-5 py-[60px] sm:py-[80px] md:px-8 xl:px-12">
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        {/* Trust Image and Name */}
        <div className="relative order-2 min-w-0 lg:order-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 -top-[44px] hidden h-[230px] w-[300px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#F01B50_2px,transparent_2.5px)] [--dots-step:24px] [background-size:24px_24px] motion-reduce:animate-none md:block"
          />

          <div className="relative">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] shadow-[0_24px_50px_rgba(0,33,105,0.14)] sm:rounded-[32px]">
              <Image
                src="/hero-2.jpg"
                alt="Students attending a college class"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>

            <div className="relative z-10 mx-auto -mt-7 w-[90%] rounded-[14px] bg-white px-4 py-5 text-center text-[14px] font-bold leading-[22px] tracking-[0.5px] text-brand-navy shadow-[0_12px_30px_rgba(0,33,105,0.16)] transition-transform duration-300 ease-in-out hover:scale-[1.02] sm:-mt-8 sm:px-6 sm:py-6 sm:text-[16px] sm:leading-[26px] motion-reduce:transition-none motion-reduce:hover:scale-100">
              DIKSHA EDUCATIONAL RESEARCH FOUNDATION
            </div>
          </div>
        </div>

        {/* Trust Information */}
        <div className="order-1 min-w-0 lg:order-2">
          <div className="mb-5 flex items-center gap-5">
            <span className="h-[2px] w-[54px] shrink-0 bg-brand-pink sm:w-[72px]" />
            <span className={SECTION_LABEL}>About Trust</span>
          </div>

          <h2 className={SECTION_HEADING}>
            &quot;Empowering the Underprivileged, Advancing Knowledge, and
            Promoting Welfare&quot;
          </h2>

          <div className="mt-6 space-y-4 sm:mt-8">
            {TRUST_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph} className={PARAGRAPH}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================================================
// ABOUT US PAGE
// ==================================================

export default function AboutUsPage() {
  return (
    <>
      <PageBanner title="About Us" />

      <main>
        <CollegeIntroduction />
        <TrustSection />
      </main>
    </>
  );
}
