"use client";

import { useState } from "react";
import PageBanner from "@/components/common/PageBanner";
import {
  LuBookOpen,
  LuCalendar,
  LuClock,
  LuLayers,
  LuSquareCheckBig,
  LuUser,
  LuUsers,
} from "react-icons/lu";
import type { IconType } from "react-icons";

type CourseSection = {
  title: string;
  heading: string;
  Icon: IconType;
  paragraphs: { label?: string; text: string }[];
};

const COURSE_SECTIONS: CourseSection[] = [
  {
    title: "About Course",
    heading: "About the Course",
    Icon: LuBookOpen,
    paragraphs: [
      {
        text: "In Bachelor of Education (B.Ed) is the full time two-years duration Programme of our College. B.Ed is perceived as essentially the first formal preparation for educators. Although its primary focus is on secondary school teaching. The B.Ed Programme in college at present is characterised by rich school experience Programme and EPC programme for students and many Co-curricular activities including sports, scouting, SUPW etc. which contribute towards more holistic teacher Education preparation.",
      },
    ],
  },
  {
    title: "Programme Transaction",
    heading: "Programme Transaction",
    Icon: LuLayers,
    paragraphs: [
      {
        text: "The B.Ed Programme involves lectures, discussions, tutorials, school based experience, work experience Psychology practicals, Visual education, EPC and Co-curricular activities including Physical Education.",
      },
    ],
  },
  {
    title: "Timings",
    heading: "Timings",
    Icon: LuClock,
    paragraphs: [
      {
        text: "The working hours are from 09:00 am to 05:00 pm (Monday to Saturday). All students are expected to remain for the entire day.",
      },
    ],
  },
  {
    title: "Attendance",
    heading: "Attendance",
    Icon: LuSquareCheckBig,
    paragraphs: [
      {
        text: "Students are expected to attend classes and other activities regularly. Under unavoidable circumstances, prior permission for leave is essential.",
      },
    ],
  },
  {
    title: "Admissions and Intake",
    heading: "Admission and Intake",
    Icon: LuUsers,
    paragraphs: [
      {
        text: "A Full-time professional teacher education Programme for the duration of two academic year, after post-graduate studies, leading to a degree of B.Ed. The admissions made by common test at state level. Total intake of Our College is 50 seats.",
      },
    ],
  },
  {
    title: "Dress Code",
    heading: "Dress Code",
    Icon: LuUser,
    paragraphs: [
      {
        label: "BOYS:",
        text: " White Shirt with Blue trouser, Navy blue Blazer.",
      },
      {
        label: "GIRLS:",
        text: " Blue Salwar Pink Kameez with blue boarder and Blue dupatta or, Pink Saree with blue Border Navy Blue Blazer Or Sweater.",
      },
    ],
  },
  {
    title: "Academic Calendar",
    heading: "Academic Calendar",
    Icon: LuCalendar,
    paragraphs: [
      {
        text: "As prescribed by NCTE, New Delhi and Jai Prakash University, Chapra.",
      },
    ],
  },
];

const BODY_TEXT =
  "text-[16px] font-normal leading-[28px] text-[#536176]";

const TAB_BUTTON_BASE =
  "group flex min-h-[120px] min-w-0 flex-col items-center justify-center gap-3 rounded-[18px] border px-3 py-5 text-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2 motion-reduce:transition-none sm:min-h-[140px] sm:gap-4 lg:aspect-square lg:min-h-0";

export default function CourseTabs() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectedSection = COURSE_SECTIONS[selectedIndex];

  return (
    <>
      {/* Shared Page Banner */}
      <PageBanner title="Course" />

      {/* Course Sections */}
      <section className="relative overflow-hidden bg-[#F9FAFB] px-5 py-[60px] font-[Arial,Helvetica,sans-serif] sm:px-8 sm:py-[80px] lg:px-10 xl:px-12">
        {/* Decorative Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(rgba(240,27,80,0.35)_2px,transparent_2.5px)] [background-size:60px_60px] motion-reduce:animate-none"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1600px]">
          {/* Course Navigation */}
          <div
            role="group"
            aria-label="Course sections"
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 lg:gap-4"
          >
            {COURSE_SECTIONS.map(({ title, Icon }, index) => {
              const isSelected = selectedIndex === index;

              return (
                <button
                  key={title}
                  type="button"
                  aria-pressed={isSelected}
                  aria-controls="course-details"
                  onClick={() => setSelectedIndex(index)}
                  className={`${TAB_BUTTON_BASE} ${
                    isSelected
                      ? "border-brand-pink bg-brand-pink text-white shadow-[0_12px_28px_rgba(240,27,80,0.20)]"
                      : "border-[#E5E9F2] bg-white text-brand-navy hover:-translate-y-1 hover:border-brand-pink/40 hover:shadow-[0_12px_28px_rgba(0,33,105,0.10)]"
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    size={30}
                    strokeWidth={1.75}
                    className="h-[30px] w-[30px] shrink-0"
                  />

                  <span className="w-full break-words text-[16px] font-bold leading-[22px]">
                    {title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Course Details */}
          <article
            id="course-details"
            aria-live="polite"
            aria-atomic="true"
            className="relative mx-auto mt-8 w-full max-w-[1000px] overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white px-5 pb-8 pt-9 text-center shadow-[0_16px_36px_rgba(0,33,105,0.07)] sm:mt-10 sm:px-8 sm:pb-9 sm:pt-10 lg:mt-12 lg:rounded-[26px] lg:px-12"
          >
            {/* Top Decorative Line */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[8px] bg-brand-navy"
            />

            {/* Heading */}
            <div className="mb-5 flex flex-wrap items-center justify-center gap-4 sm:mb-6 sm:gap-5">
             <h2 className="text-[20px] font-semibold uppercase leading-[28px] tracking-[1.5px] text-brand-pink"></h2>

              <span
                aria-hidden="true"
                className="hidden h-[2px] w-[54px] shrink-0 bg-brand-pink sm:block"
              />
            </div>

            {/* Course Paragraphs */}
            <div className="space-y-4 text-justify">
              {selectedSection.paragraphs.map(({ label, text }) => (
                <p key={`${label ?? ""}${text}`} className={BODY_TEXT}>
                  {label && (
                    <strong className="font-bold text-brand-navy">
                      {label}
                    </strong>
                  )}
                  {text}
                </p>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}