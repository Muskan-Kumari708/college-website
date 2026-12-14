
import PageBanner from "@/components/common/PageBanner";
import { FiCamera } from "react-icons/fi";

// Gallery placeholder tiles
const TILES = Array.from({ length: 8 }, (_, index) => index);

export default function GalleryPage() {
  return (
    <>
      {/* ================= SHARED PAGE BANNER ================= */}
      <PageBanner title="Gallery" />

      {/* ================= GALLERY SECTION ================= */}
      <section
        className="
          dots-drift relative overflow-hidden bg-white
          px-5 py-[60px] md:px-8 md:py-[80px]
          [background-image:radial-gradient(#B4BDD6_2px,transparent_2.5px)]
          [background-size:60px_60px]
        "
      >
        {/* Decorative pink glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -left-[140px] top-[30%]
            h-[420px] w-[360px] rounded-full
            bg-[#FFE9EE] opacity-70 blur-3xl
          "
        />

        {/* Gallery card */}
        <div
          className="
            relative mx-auto flex h-[340px] w-full max-w-[900px]
            items-center justify-center overflow-hidden
            rounded-[24px] border border-[#E5E9F2]
            bg-[#F8FAFC]
            shadow-[0_24px_50px_rgba(0,33,105,0.08)]
            sm:h-[400px] md:h-[460px] md:rounded-[32px]
            lg:h-[520px] xl:rounded-[40px]
          "
        >
          {/* Blurred background tiles */}
          <div
            aria-hidden="true"
            className="
              absolute inset-0 grid grid-cols-2 gap-4 p-4
              sm:grid-cols-3 sm:gap-5 sm:p-5
              lg:grid-cols-4 lg:gap-6 lg:p-6
            "
          >
            {TILES.map((tile) => (
              <div
                key={tile}
                className="
                  rounded-[20px] bg-[#EDF0F6] opacity-70
                  blur-[8px]
                  shadow-[0_8px_20px_rgba(0,33,105,0.05)]
                "
              />
            ))}
          </div>

          {/* Center content */}
          <div className="relative z-10 flex flex-col items-center px-5 text-center">
            {/* Camera icon */}
            <div
              className="
                camera-float flex h-[64px] w-[64px]
                items-center justify-center rounded-full
                bg-brand-navy text-white
                shadow-[0_12px_24px_rgba(0,33,105,0.25)]
                md:h-[72px] md:w-[72px]
              "
            >
              <FiCamera
                strokeWidth={2}
                className="size-[28px] md:size-[32px]"
                aria-hidden="true"
              />
            </div>

            {/* Heading */}
            <h2 className="text-[40px] font-semibold leading-[1.2] text-brand-navy">
              Coming Soon!
            </h2>

            {/* Description */}
            <p
              className="
                mt-4 max-w-[480px]
                text-[16px] font-normal leading-[28px]
                text-[#334155]
                lg:mt-6
              "
            >
              We are currently curating the best moments, events, and memories
              of our college life. Stay tuned for our visual gallery!
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
