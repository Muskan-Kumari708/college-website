import Image from "next/image";

export default function Legacy() {
  return (
    <section
      id="legacy"
      className="relative w-full overflow-hidden bg-white px-5 py-[60px] sm:px-8 sm:py-[80px] lg:px-10 xl:px-12"
    >
      {/* Image column = image width (420px), text column takes all remaining space */}
      <div className="mx-auto grid w-full max-w-[1600px] min-w-0 grid-cols-1 items-center gap-14 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-16 xl:gap-20">
        {/* LEFT: Legacy image */}
        <div className="group relative mx-auto w-full min-w-0 max-w-[360px] cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 sm:max-w-[400px] lg:mx-0 lg:max-w-[420px]">
          {/* Pink background shape (shifted up-left) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -translate-x-3 -translate-y-3 rounded-[20px] bg-[#FFE9EC] sm:-translate-x-4 sm:-translate-y-4 sm:rounded-[24px]"
          />
          {/* Outline frame (shifted down-right) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-[22px] border-2 border-[#E4E6F5] sm:translate-x-4 sm:translate-y-4 sm:rounded-[28px]"
          />
          {/* Image: square frame, object-top keeps the face visible */}
          <div className="relative z-10 aspect-square w-full overflow-hidden rounded-[20px] bg-white shadow-[0_20px_40px_rgba(0,33,105,0.10)] transition-shadow duration-500 group-hover:shadow-[0_28px_50px_rgba(0,33,105,0.18)] sm:rounded-[24px]">
            <Image
              src="/legacy.jpg"
              alt="The legacy and history of MPS B.Ed College"
              fill
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 400px, 360px"
              className="object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </div>

        {/* RIGHT: Text content (fills the remaining width) */}
        <div className="flex w-full min-w-0 flex-col justify-center">
          {/* Section label: 14px / 700 / 20px */}
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-10 shrink-0 bg-[#4B5563]" />
            <span className="whitespace-nowrap text-[14px] font-bold uppercase leading-[20px] tracking-[2px] text-brand-pink">
              Our Legacy
            </span>
          </div>

          {/* Section heading: 40px / 800 / 1.2 */}
         {/* Section heading: 40px / 600 / 1.2 */}
<h2 className="text-[40px] font-semibold leading-[1.2] text-brand-navy">
  Our Legacy
</h2>

          {/* Body paragraphs: 16px / 400 / 28px */}
          <div className="mt-5 w-full text-left text-[16px] font-normal leading-[28px] text-[#475569]">
            <p>
              The College establishment and its proceedings and activities
              thereafter, draw inspiration from one of the most magnificent
              personalities of Hathwa Raj, the Late Maharaja Bahadur of
              Hathwa, Gopeshwar Pratap Sahi. He was a learned figure and a true
              appreciator of education for who education to one and all was not
              only desirable but obligatory as well.
            </p>

            <p className="mt-5">
              The Late Raj Mata of Hathwa, HH Durgeshwari Sahi was the torch
              bearer of Indian Culture and tradition, and it is all due to her
              that today we are inspired to inculcate, within us patriotism and
              love for Indian culture and tradition and implement the same in
              all our actions and opinions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}