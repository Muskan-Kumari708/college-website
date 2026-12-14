import Image from "next/image";
import PageBanner from "@/components/common/PageBanner";

const SECTION_LABEL =
  "text-[14px] font-bold uppercase leading-[22px] tracking-[2.5px] text-brand-pink sm:text-[16px] sm:leading-[26px] sm:tracking-[3px]";

const SECTION_HEADING =
  "text-[40px] font-semibold leading-[1.2] text-brand-navy"

const BODY_TEXT =
  "text-[16px] font-normal leading-[28px] text-[#536176]";

function PrincipalMessage() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-[60px] font-[Arial,Helvetica,sans-serif] sm:py-[80px] md:px-8 xl:px-12">
      {/* Decorative Dotted Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[48px] hidden h-[250px] w-[280px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#9AAACB_2px,transparent_2.5px)] [background-size:23px_23px] motion-reduce:animate-none lg:block"
      />

      {/* Decorative Background Shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[140px] -left-[120px] h-[380px] w-[480px] rounded-full bg-[#fff4f7] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        {/* Principal Information */}
        <div className="order-2 min-w-0 lg:order-1">
          <div className="mb-5 flex flex-wrap items-center gap-5">
            <span className={SECTION_LABEL}>
              Principal
            </span>

            <span
              aria-hidden="true"
              className="h-[2px] w-[54px] shrink-0 bg-brand-pink sm:w-[72px]"
            />
          </div>

          <h2 className={SECTION_HEADING}>
            Dr. Alok Tiwari
          </h2>

          {/* Qualifications */}
          <div className="mt-5 inline-flex max-w-full flex-wrap rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-[16px] font-bold leading-[24px] text-brand-pink shadow-[0_3px_8px_rgba(15,23,42,0.08)]">
            M.Sc., M.A, M.Ed, M.Phil, Ph.D
          </div>

          {/* Principal Message */}
          <div className="mt-8 max-w-[680px] space-y-4 text-justify">
            <p className={BODY_TEXT}>
              Welcome to Maharani Punam Sahi B.Ed College, where excellence
              meets education. As the Principal of this esteemed institution, I
              am proud to lead a dedicated team of educators committed to
              nurturing the minds of our future leaders.
            </p>

            <p className={BODY_TEXT}>
              At Maharani Punam Sahi B.Ed College, we believe in fostering a
              dynamic learning environment that promotes innovation, critical
              thinking, and holistic development. Our mission is to empower our
              students with the knowledge and skills they need to excel in their
              chosen fields and contribute meaningfully to society.
            </p>

            <p className={BODY_TEXT}>
              Join us on a journey of academic excellence and personal growth at
              Maharani Punam Sahi B.Ed College.
            </p>
          </div>
        </div>

        {/* Principal Image */}
        <div className="relative order-1 mx-auto mt-2 w-full max-w-[680px] lg:order-2 lg:mt-0">
          {/* Background Frame */}
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-5 h-full w-full rounded-[28px] bg-[#E8ECF5] sm:-bottom-7 sm:-right-7 sm:rounded-[36px]"
          />

          {/* Principal Photo */}
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] shadow-[0_24px_50px_rgba(0,33,105,0.14)] sm:rounded-[32px]">
            <Image
              src="/college-principal.jpg"
              alt="Dr. Alok Tiwari , Principal of Maharani Punam Sahi B.Ed College"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, (min-width: 640px) 90vw, 100vw"
              className="object-cover object-[center_30%] transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PrincipalPage() {
  return (
    <>
      <PageBanner title="Principal" />
      <PrincipalMessage />
    </>
  );
}