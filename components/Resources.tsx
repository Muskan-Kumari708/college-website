
"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import {
  FiAward,
  FiBell,
  FiChevronDown,
  FiDollarSign,
  FiDownload,
  FiFileText,
  FiList,
  FiPieChart,
  FiShield,
  FiUsers,
} from "react-icons/fi";

interface ResourceItem {
  title: string;
  href: string;
  Icon: IconType;
}

const RESOURCES: ResourceItem[] = [
  { title: "MPS Faculty", href: "#", Icon: FiUsers },
  { title: "Student List", href: "#", Icon: FiList },
  { title: "Merit List", href: "#", Icon: FiAward },
  { title: "Admission Notice", href: "#", Icon: FiBell },
  { title: "Affidavit", href: "#", Icon: FiFileText },
  { title: "Balance Sheet on 31st March", href: "#", Icon: FiPieChart },
  { title: "Fee Structure", href: "/fee-structure", Icon: FiDollarSign },
  { title: "NCTE", href: "#", Icon: FiShield },
];

const MORE_RESOURCES: ResourceItem[] = [
  { title: "Land Documents", href: "#", Icon: FiFileText },
  { title: "Building Plan", href: "#", Icon: FiFileText },
  { title: "Fire Safety Certificate", href: "#", Icon: FiShield },
  { title: "Faculty List", href: "#", Icon: FiUsers },
];

function ResourceCard({ title, href, Icon }: ResourceItem) {
  const isPlaceholder = href === "#";

  return (
    <a
      href={href}
      aria-label={`${title} - Click to view or download`}
      className="group flex min-h-[100px] w-full min-w-0 items-center gap-4 rounded-[16px] border-l-[6px] border-brand-navy bg-white px-4 py-4 shadow-[0_4px_10px_rgba(0,33,105,0.10)] transition-all duration-300 hover:border-brand-pink hover:shadow-[0_12px_28px_rgba(0,33,105,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2"
      onClick={
        isPlaceholder
          ? (event) => event.preventDefault()
          : undefined
      }
    >
      <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[11px] bg-[#F8FAFC] text-brand-navy transition-colors duration-300 group-hover:bg-brand-pink group-hover:text-white">
        <Icon className="size-6" strokeWidth={1.5} />
      </span>

      <span className="flex min-w-0 flex-1 flex-col justify-center">
        <span className="break-words text-[16px] font-bold leading-[22px] text-brand-navy transition-colors duration-300 group-hover:text-brand-pink">
          {title}
        </span>

        <span className="mt-1 text-[14px] font-normal leading-[20px] text-[#94A3B8]">
          Click to view or download
        </span>
      </span>

      <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#F1F5F9] text-[#94A3B8] transition-colors duration-300 group-hover:bg-brand-navy group-hover:text-white">
        <FiDownload className="size-5" strokeWidth={1.5} />
      </span>
    </a>
  );
}

export default function Resources() {
  const [showMore, setShowMore] = useState(false);

  const items = showMore
    ? [...RESOURCES, ...MORE_RESOURCES]
    : RESOURCES;

  return (
    <section
      id="resources"
      className="relative w-full scroll-mt-[80px] overflow-hidden bg-[#F0F3F8] px-5 pt-[60px] pb-[35px] font-[Arial,Helvetica,sans-serif] [background-image:linear-gradient(rgba(0,33,105,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,33,105,0.06)_1px,transparent_1px)] [background-size:60px_60px] sm:px-8 sm:pt-[80px] sm:pb-[50px] lg:px-10 xl:px-12"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        {/* Section Label */}
        <div className="mb-4 flex items-center gap-4">
          <span className="text-[14px] font-bold uppercase tracking-[2px] text-brand-pink">
            Explore Top Categories
          </span>

          <span className="h-[2px] w-[48px] shrink-0 bg-brand-pink sm:w-[65px]" />
        </div>

        {/* Section Heading */}
        {/* Section Heading */}
<h2 className="text-[40px] font-semibold leading-[1.2] text-brand-navy">
  Useful Links & Resources
</h2>

        {/* Resources Grid */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {items.map((item) => (
            <ResourceCard key={item.title} {...item} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            aria-expanded={showMore}
            aria-controls="more-resources"
            onClick={() => setShowMore((value) => !value)}
            className="group flex h-[50px] w-[180px] items-center justify-center gap-3 rounded-[6px] border-2 border-brand-navy bg-transparent px-5 text-[16px] font-bold text-brand-navy transition-colors duration-300 hover:bg-brand-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2"
          >
            {showMore ? "Show Less" : "Load More"}

            <FiChevronDown
              strokeWidth={2.5}
              className={`size-5 transition-transform duration-300 ${
                showMore ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        <div id="more-resources" className="sr-only" aria-live="polite">
          {showMore ? "Additional resources are displayed." : ""}
        </div>
      </div>
    </section>
  );
}
