import Image from "next/image";
import PageBanner from "@/components/common/PageBanner";

const SECTION_LABEL =
  "text-[14px] font-bold uppercase leading-[22px] tracking-[2.5px] text-brand-pink sm:text-[16px] sm:leading-[26px] sm:tracking-[3px]";

const BODY_TEXT =
  "text-[16px] font-normal leading-[28px] text-[#536176]";

function ChairpersonMessage() {
  return (
    <section className="relative overflow-hidden bg-[#F5F7FB] px-5 py-[60px] font-[Arial,Helvetica,sans-serif] sm:py-[80px] md:px-8 xl:px-12">
      {/* Decorative Dotted Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[48px] hidden h-[250px] w-[280px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#F6557D_2px,transparent_2.5px)] [background-size:23px_23px] motion-reduce:animate-none lg:block"
      />

      {/* Decorative Background Shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[140px] -left-[120px] h-[380px] w-[480px] rounded-full bg-[#fff4f7] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        {/* Chairperson Information */}
        <div className="order-2 min-w-0 lg:order-1">
          <div className="mb-5 flex flex-wrap items-center gap-5">
            <span className={SECTION_LABEL}>
              Chairperson
            </span>

            <span
              aria-hidden="true"
              className="h-[2px] w-[54px] shrink-0 bg-brand-pink sm:w-[72px]"
            />
          </div>

         <h2 className="text-[40px] font-semibold leading-[1.2] text-brand-navy">
  HH Maharani Punam Sahi
</h2>

          {/* Chairperson Message */}
          <div className="mt-8 max-w-[680px] space-y-4 text-justify">
            <p className={BODY_TEXT}>
              Dear Students of Maharani Punam Sahi B.Ed College, As the
              chairperson, I extend a warm welcome to each one of you on this
              academic journey. Our commitment to excellence in education is
              unwavering, and we are dedicated to providing you with the tools
              and support needed to thrive.
            </p>

            <p className={BODY_TEXT}>
              Remember, your time here is not just about acquiring knowledge but
              also about personal growth and development. Embrace the
              opportunities, challenge yourself, and make the most of every
              moment. Our college is not just a place of learning; it&apos;s a
              community where you can explore, discover, and build lasting
              connections.
            </p>

            <p className={BODY_TEXT}>
              As your chairperson, my door is always open. Feel free to share
              your ideas, concerns, and aspirations. Together, let&apos;s create
              an environment that fosters learning, innovation, and success.
              Wishing you a fulfilling and enriching academic year ahead.
            </p>
          </div>
        </div>

        {/* Chairperson Image */}
        <div className="relative order-1 mx-auto mt-2 w-full max-w-[680px] lg:order-2 lg:mt-0">
          {/* Background Frame */}
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-5 h-full w-full rounded-[28px] bg-[#E8ECF5] sm:-bottom-7 sm:-right-7 sm:rounded-[36px]"
          />

          {/* Chairperson Photo */}
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] shadow-[0_24px_50px_rgba(0,33,105,0.14)] sm:rounded-[32px]">
           <Image
  src="/college-owner.jpg"
  alt="HH Maharani Punam Sahi, Chairperson"
  fill
  priority
  sizes="(min-width: 1024px) 50vw, (min-width: 640px) 90vw, 100vw"
  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
/>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ChairpersonPage() {
  return (
    <>
      <PageBanner title="Chairperson" />
      <ChairpersonMessage />
    </>
  );
}