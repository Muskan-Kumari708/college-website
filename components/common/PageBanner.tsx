
import Link from "next/link";
import { FiChevronRight, FiHome } from "react-icons/fi";

interface PageBannerProps {
  title: string;
}

export default function PageBanner({ title }: PageBannerProps) {
  return (
    <section
      className="
        relative flex h-[140px] w-full flex-col
        items-center justify-center overflow-hidden
        bg-[#092970] px-5 text-center text-white
        font-[Arial,Helvetica,sans-serif]
        [background-image:linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)]
        [background-size:28px_28px]
        sm:h-[160px]
      "
    >
      <h1 className="text-[36px] font-extrabold leading-[1.15] sm:text-[48px]">
        {title}
      </h1>

      <nav
        aria-label="Breadcrumb"
        className="
          mt-3 flex min-h-[34px] items-center justify-center
          gap-2 rounded-full border border-white/10
          bg-[#06215f]/70 px-4 text-[12px] leading-[18px]
          sm:mt-4 sm:min-h-[36px] sm:px-5 sm:text-[14px]
        "
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
        >
          <FiHome size={16} aria-hidden="true" />
          <span>Home</span>
        </Link>

        <FiChevronRight
          size={14}
          aria-hidden="true"
          className="shrink-0 text-white/50"
        />

        <span className="font-semibold text-white">{title}</span>
      </nav>
    </section>
  );
}
