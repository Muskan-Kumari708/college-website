
import Image from "next/image";
import { FiBell } from "react-icons/fi";

interface Notice {
  date: string;
  title: string;
  href: string;
}

interface Topper {
  name: string;
  batch: string;
  image: string;
}

const NOTICES: Notice[] = [
  { date: "12 Oct 2026", title: "Holiday on account of Diwali", href: "#" },
  { date: "05 Oct 2026", title: "First Semester Examination Schedule", href: "#" },
  { date: "28 Sep 2026", title: "Submission of Assignment for B.Ed 2nd Year", href: "#" },
  { date: "15 Sep 2026", title: "Registration details for Upcoming Seminar", href: "#" },
  { date: "01 Sep 2026", title: "Download admit card for internal exams", href: "#" },
];

const TOPPERS: Topper[] = [
  { name: "Banti Kumari", batch: "Batch: 2019-21", image: "/topper-1.jpg" },
  { name: "Palwee Kumari", batch: "Batch: 2021-23", image: "/topper-2.jpg" },
];

const LABEL =
  "text-[14px] font-bold leading-[20px] uppercase tracking-[2px] text-brand-pink";

const HEADING =
  "mt-3 text-[40px] font-semibold leading-[1.2] text-brand-navy";

export default function Notices() {
  return (
    <section
      id="notices"
      className="
        relative w-full overflow-hidden
        bg-[#F0F3F8]
        bg-[linear-gradient(rgba(0,33,105,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,33,105,0.06)_1px,transparent_1px)]
        bg-[size:60px_60px]
        px-5 py-[60px]
        sm:px-8 sm:py-[80px]
        lg:px-10 xl:px-12
      "
    >
      <div
        className="
          mx-auto grid w-full max-w-[1600px] min-w-0
          grid-cols-1 items-start gap-8
          lg:grid-cols-3 lg:gap-x-12 lg:gap-y-8
        "
      >
        {/* ================= NOTICE BOARD ================= */}
        <div className="flex min-w-0 flex-col">
          <div className="flex items-center">
            <span className={LABEL}>Notice Board</span>
            <span className="ml-5 hidden h-[2px] w-10 bg-brand-pink sm:block" />
          </div>

          <h2 className={HEADING}>Latest Notice</h2>

          {/* NOTICE CARD */}
          <div
            className="
              mt-5 flex h-[390px] min-w-0 flex-col
              overflow-hidden rounded-[18px]
              border border-[#E2E8F0] bg-white
              shadow-[0_12px_28px_rgba(0,33,105,0.08)]
            "
          >
            <div className="flex min-h-[48px] shrink-0 items-center gap-3 bg-brand-navy px-4 py-2">
              <FiBell
                strokeWidth={1.5}
                aria-hidden="true"
                className="size-5 shrink-0 text-brand-pink"
              />

              <span className="text-[16px] font-bold leading-[24px] text-white">
                Important Updates
              </span>
            </div>

            {/* ORIGINAL AUTOMATIC SCROLLING */}
            <div className="notice-scroll-container min-h-0 flex-1 px-1 py-2">
              <div className="notice-scroll-track">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    className="notice-scroll-group"
                    aria-hidden={copy === 1}
                  >
                    {NOTICES.map((notice) => (
                      <a
                        key={notice.title}
                        href={notice.href}
                        tabIndex={copy === 1 ? -1 : undefined}
                        className="
                          group mx-2 block rounded-lg
                          border-b border-[#EEF1F6]
                          px-3 py-2
                          transition-colors duration-300
                          hover:bg-[#F8FAFC]
                          focus-visible:outline-2
                          focus-visible:outline-offset-2
                          focus-visible:outline-brand-pink
                        "
                      >
                        <span className="block text-[13px] font-bold leading-[20px] text-brand-pink">
                          {notice.date}
                        </span>

                        <span className="mt-1 block text-[15px] font-bold leading-[23px] text-menu-text transition-colors duration-300 group-hover:text-brand-navy">
                          {notice.title}
                        </span>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================= OUR TOPPERS ================= */}
        <div className="flex min-w-0 flex-col lg:col-span-2">
          <div className="flex items-center">
            <span className={LABEL}>Our Toppers</span>
            <span className="ml-5 hidden h-[2px] w-10 bg-brand-pink sm:block" />
          </div>

          <h2 className={HEADING}>Meet our Toppers</h2>

          {/* TOPPER CARDS */}
          <div
            className="
              mt-5 grid min-w-0
              grid-cols-1 gap-5
              sm:grid-cols-2
            "
          >
            {TOPPERS.map((topper, index) => (
              <article
                key={topper.name}
                className="
                  group relative flex h-[390px] min-w-0
                  flex-col overflow-hidden
                  rounded-[18px]
                  border border-[#BFC8D5]
                  bg-white
                  shadow-[0_12px_26px_rgba(0,33,105,0.07)]
                  transition-all duration-300 ease-out
                  hover:scale-[1.02]
                  hover:border-[#AAB8CC]
                  hover:shadow-[0_18px_32px_rgba(0,33,105,0.12)]
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                "
              >
                {/* TOPPER IMAGE */}
                <div className="relative min-h-0 w-full flex-1 overflow-hidden bg-[#F8FAFC]">
                  <Image
                    src={topper.image}
                    alt={`Photo of ${topper.name}`}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 100vw"
                    className="
                      object-cover
                      object-[center_15%]
                      sm:object-[center_10%]
                      lg:object-[center_15%]
                      transition-transform duration-[1200ms]
                      ease-out
                      group-hover:scale-110
                      motion-reduce:transition-none
                    "
                  />
                </div>

                {/* TOPPER DETAILS */}
                <div
                  className="
                    flex min-h-[110px] shrink-0
                    flex-col items-center justify-center
                    bg-white px-3 py-3 text-center
                  "
                >
                  <h3 className="text-[24px] font-bold leading-[30px] text-brand-navy">
                    {topper.name}
                  </h3>

                  <span
                    className="
                      mt-2 inline-flex min-h-[36px]
                      items-center justify-center
                      rounded-full border border-[#EEF1F6]
                      bg-[#F8FAFC] px-4 py-2
                      text-[14px] font-bold leading-[20px]
                      text-brand-pink
                      shadow-[0_2px_8px_rgba(0,33,105,0.04)]
                      transition-colors duration-300
                      group-hover:border-brand-pink
                      group-hover:bg-brand-pink
                      group-hover:text-white
                    "
                  >
                    {topper.batch}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
