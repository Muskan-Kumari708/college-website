import Image from "next/image";
import PageBanner from "@/components/common/PageBanner";
import type { ReactNode } from "react";

type TableRecord = {
  id: string;
};

type TableColumn<Row extends TableRecord> = {
  id: string;
  heading: string;
  widthClass: string;
  headerClassName?: string;
  cellClassName?: string;
  render: (row: Row, index: number) => ReactNode;
};

type AcademicStaff = TableRecord & {
  name: string;
  designation: string;
  academicQualifications: string[];
  professionalQualification: string;
  dateOfBirth: string;
  dateOfAppointment: string;
  natureOfAppointment: string;
  photo: string;
  photoPositionClass: string;
};

type AdministrativeStaff = TableRecord & {
  name: string;
  designation: string;
  academicQualifications: string[];
  professionalQualification: string;
  dateOfBirth: string;
  dateOfAppointment: string;
  natureOfAppointment: string;
  retirementBenefits: string;
};

type Vacancy = TableRecord & {
  academicPosition: string;
  academicVacancies: string;
  otherStaff: string;
  otherVacancies: string;
};

/* =========================
   STAFF DATA
========================= */

const academicStaff: AcademicStaff[] = [
  {
    id: "alok-tiwari",
    name: "DR. ALOK TIWARI",
    designation: "PRINCIPAL",
    academicQualifications: [
      "M.Sc., M.A.",
      "(Edu.) M.Phil,",
      "Ph. D.",
      "(Education)",
    ],
    professionalQualification: "B.Ed., M.Ed.",
    dateOfBirth: "20.04.1978",
    dateOfAppointment: "13.02.2015",
    natureOfAppointment: "Permanent",
    photo: "/DR.%20ALOK%20TIWARI.jpg",
    photoPositionClass: "object-[center_100%]",
  },
  {
    id: "vivek-tiwari",
    name: "VIVEK KUMAR TIWARI",
    designation: "ASST. PROF",
    academicQualifications: [
      "M.A. (Education)",
      "M.A. (Hindi)",
      "M.A. (Pol. Science)",
    ],
    professionalQualification: "B.Ed., M.Ed.",
    dateOfBirth: "04.03.1987",
    dateOfAppointment: "11.06.2018",
    natureOfAppointment: "Permanent",
    photo: "/VIVEK%20KUMAR%20TIWARI.jpg",
    photoPositionClass: "object-[center_0%]",
  },
  {
    id: "kaushal-singh",
    name: "KAUSHAL KUMAR SINGH",
    designation: "ASST. PROF",
    academicQualifications: ["M.Sc.", "(Zoology)"],
    professionalQualification: "B.Ed., M.Ed.",
    dateOfBirth: "02.12.1989",
    dateOfAppointment: "02.06.2018",
    natureOfAppointment: "Permanent",
    photo: "/KAUSHAL%20KUMAR%20SINGH.jpg",
    photoPositionClass: "object-[center_50%]",
  },
];

const administrativeStaff: AdministrativeStaff[] = [
  {
    id: "rajneesh-singh",
    name: "RAJNEESH KUMAR SINGH",
    designation: "Librarian",
    academicQualifications: ["B.LIS"],
    professionalQualification: "-",
    dateOfBirth: "01.05.1983",
    dateOfAppointment: "25.03.2014",
    natureOfAppointment: "Permanent",
    retirementBenefits: "NA",
  },
  {
    id: "vivek-tiwari-admin",
    name: "VIVEK KUMAR TIWARI",
    designation: "ASST. PROF",
    academicQualifications: [
      "M.A. (Education)",
      "M.A. (Hindi)",
      "M.A. (Pol. Science)",
    ],
    professionalQualification: "B.Ed., M.Ed.",
    dateOfBirth: "04.03.1987",
    dateOfAppointment: "11.06.2018",
    natureOfAppointment: "Permanent Full Time",
    retirementBenefits: "NA",
  },
  {
    id: "kaushal-singh-admin",
    name: "KAUSHAL KUMAR SINGH",
    designation: "ASST. PROF",
    academicQualifications: ["M.Sc.", "(Zoology)"],
    professionalQualification: "B.Ed., M.Ed.",
    dateOfBirth: "02.12.1989",
    dateOfAppointment: "02.06.2018",
    natureOfAppointment: "Permanent Full Time",
    retirementBenefits: "NA",
  },
];

const vacancies: Vacancy[] = [
  {
    id: "principal-hod",
    academicPosition: "Principal/HOD",
    academicVacancies: "NIL",
    otherStaff: "Administrative Staff",
    otherVacancies: "00",
  },
  {
    id: "professor",
    academicPosition: "Professor",
    academicVacancies: "NIL",
    otherStaff: "Technical Staff",
    otherVacancies: "00",
  },
  {
    id: "associate-reader",
    academicPosition: "Associate Professor/Reader",
    academicVacancies: "NIL",
    otherStaff: "Professional Staff",
    otherVacancies: "00",
  },
  {
    id: "associate-lecturer",
    academicPosition: "Associate Professor/Lecturer",
    academicVacancies: "05",
    otherStaff: "",
    otherVacancies: "",
  },
];

/* =========================
   SHARED STYLES
========================= */

const SECTION_HEADING =
  "text-[14px] font-bold uppercase leading-[22px] tracking-[2.5px] text-brand-pink sm:text-[16px] sm:leading-[26px] sm:tracking-[3px]"

const TABLE_HEADER =
  "bg-[#002169] px-3 py-6 text-[16px] font-bold leading-[28px] text-white";

const TABLE_CELL =
  "border-t border-[#EDF0F5] px-3 py-5 align-middle text-[16px] leading-[28px] text-[#536176]";

/* =========================
   SECTION HEADING
========================= */

function SectionHeading({ children }: { children: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <h2 className={SECTION_HEADING}>{children}</h2>

      <span
        aria-hidden="true"
        className="h-[2px] w-[66px] shrink-0 bg-[#F01B50]"
      />
    </div>
  );
}

/* =========================
   QUALIFICATION LIST
========================= */

function QualificationList({ items }: { items: string[] }) {
  return (
    <div>
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="block">
          {item}
        </span>
      ))}
    </div>
  );
}

/* =========================
   REUSABLE STAFF TABLE
   Below 1200px: horizontal scroll
   1200px and above: fits inside the container
========================= */

function StaffTable<Row extends TableRecord>({
  label,
  rows,
  columns,
}: {
  label: string;
  rows: Row[];
  columns: TableColumn<Row>[];
}) {
  return (
    <div className="w-full min-w-0">
      <div
        role="region"
        aria-label={`${label} (scroll horizontally on small screens)`}
        tabIndex={0}
        className="w-full min-w-0 overflow-x-auto overscroll-x-contain rounded-[16px] border border-[#E5E9F2] bg-white shadow-[0_12px_32px_rgba(0,33,105,0.07)] [-webkit-overflow-scrolling:touch] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink sm:rounded-[24px]"
      >
        <table
          aria-label={label}
          className="w-full min-w-[1100px] table-fixed border-separate border-spacing-0 text-left min-[1200px]:min-w-0"
        >
          <caption className="sr-only">{label}</caption>

          <colgroup>
            {columns.map((column) => (
              <col key={column.id} className={column.widthClass} />
            ))}
          </colgroup>

          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className={`${TABLE_HEADER} !px-2 ${column.headerClassName ?? ""}`}
                >
                  {column.heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={row.id}
                className={rowIndex % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
              >
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={`${TABLE_CELL} !px-2 ${column.cellClassName ?? ""}`}
                  >
                    {column.render(row, rowIndex)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================
   ACADEMIC STAFF COLUMNS
========================= */

const academicColumns: TableColumn<AcademicStaff>[] = [
  {
    id: "academic-serial",
    heading: "S. No.",
    widthClass: "w-[6%]",
    headerClassName: "text-center",
    cellClassName: "text-center font-semibold text-[#9AAACB]",
    render: (_, index) => index + 1,
  },
  {
    id: "academic-name",
    heading: "Staff Member",
    widthClass: "w-[12%]",
    cellClassName: "font-bold text-[#002169]",
    render: (row) => row.name,
  },
  {
    id: "academic-designation",
    heading: "Designation",
    widthClass: "w-[10%]",
    cellClassName: "font-bold text-[#3B4B64]",
    render: (row) => row.designation,
  },
  {
    id: "academic-qualification",
    heading: "Academic Qualif.",
    widthClass: "w-[13%]",
    render: (row) => (
      <QualificationList items={row.academicQualifications} />
    ),
  },
  {
    id: "academic-professional-qualification",
    heading: "Professional Qualif.",
    widthClass: "w-[12%]",
    render: (row) => row.professionalQualification,
  },
  {
    id: "academic-dob",
    heading: "D.O.B",
    widthClass: "w-[9%]",
    cellClassName: "whitespace-nowrap",
    render: (row) => row.dateOfBirth,
  },
  {
    id: "academic-appointment-date",
    heading: "Date of Appt.",
    widthClass: "w-[10%]",
    render: (row) => row.dateOfAppointment,
  },
  {
    id: "academic-appointment-type",
    heading: "Nature of Appt.",
    widthClass: "w-[11%]",
    render: (row) => row.natureOfAppointment,
  },
  {
    id: "academic-status",
    heading: "Status",
    widthClass: "w-[8%]",
    headerClassName: "text-center",
    cellClassName: "text-center",
    render: () => (
      <span className="inline-flex whitespace-nowrap rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-[14px] font-bold leading-[20px] text-emerald-700">
        Approved
      </span>
    ),
  },
  {
    id: "academic-photo",
    heading: "Photos",
    widthClass: "w-[9%]",
    headerClassName: "text-center",
    cellClassName: "text-center",
    render: (row) => (
      <div className="relative mx-auto h-[88px] w-[66px] overflow-hidden rounded-[8px] border border-[#E2E8F0] shadow-[0_2px_8px_rgba(15,23,42,0.12)]">
        <Image
          src={row.photo}
          alt={`Photograph of ${row.name}`}
          fill
          sizes="66px"
          className={`origin-top scale-[2] object-cover ${row.photoPositionClass}`}
        />
      </div>
    ),
  },
];

/* =========================
   ADMINISTRATIVE STAFF COLUMNS
========================= */

const administrativeColumns: TableColumn<AdministrativeStaff>[] = [
  {
    id: "admin-serial",
    heading: "S. No.",
    widthClass: "w-[6%]",
    headerClassName: "text-center",
    cellClassName: "text-center font-semibold text-[#9AAACB]",
    render: (_, index) => index + 1,
  },
  {
    id: "admin-name",
    heading: "Staff Member",
    widthClass: "w-[14%]",
    cellClassName: "font-bold text-[#002169]",
    render: (row) => row.name,
  },
  {
    id: "admin-designation",
    heading: "Designation",
    widthClass: "w-[12%]",
    cellClassName: "font-bold text-[#3B4B64]",
    render: (row) => row.designation,
  },
  {
    id: "admin-academic-qualification",
    heading: "Academic Qualif.",
    widthClass: "w-[14%]",
    render: (row) => (
      <QualificationList items={row.academicQualifications} />
    ),
  },
  {
    id: "admin-professional-qualification",
    heading: "Professional Qualif.",
    widthClass: "w-[12%]",
    render: (row) => row.professionalQualification,
  },
  {
    id: "admin-dob",
    heading: "D.O.B",
    widthClass: "w-[9%]",
    cellClassName: "whitespace-nowrap",
    render: (row) => row.dateOfBirth,
  },
  {
    id: "admin-appointment-date",
    heading: "Date of Appt.",
    widthClass: "w-[10%]",
    render: (row) => row.dateOfAppointment,
  },
  {
    id: "admin-appointment-type",
    heading: "Nature of Appt.",
    widthClass: "w-[12%]",
    render: (row) => row.natureOfAppointment,
  },
  {
    id: "admin-retirement-benefits",
    heading: "Retirements Benefits CPF",
    widthClass: "w-[11%]",
    render: (row) => row.retirementBenefits,
  },
];

/* =========================
   VACANCY TABLE COLUMNS
========================= */

const vacancyColumns: TableColumn<Vacancy>[] = [
  {
    id: "vacancy-serial",
    heading: "S. No.",
    widthClass: "w-[8%]",
    headerClassName: "text-center",
    cellClassName: "text-center font-semibold text-[#9AAACB]",
    render: (_, index) => index + 1,
  },
  {
    id: "vacancy-academic-position",
    heading: "Academic Positions",
    widthClass: "w-[27%]",
    cellClassName: "font-bold text-[#002169]",
    render: (row) => row.academicPosition,
  },
  {
    id: "vacancy-academic-count",
    heading: "No. of Vacant Positions",
    widthClass: "w-[22%]",
    cellClassName: "font-bold text-[#3B4B64]",
    render: (row) => row.academicVacancies,
  },
  {
    id: "vacancy-other-staff",
    heading: "Other Staff",
    widthClass: "w-[20%]",
    render: (row) => row.otherStaff,
  },
  {
    id: "vacancy-other-count",
    heading: "No. of Vacant Positions",
    widthClass: "w-[23%]",
    render: (row) => row.otherVacancies,
  },
];

/* =========================
   MAIN PAGE
========================= */

export default function StaffFacultyPage() {
  return (
    <>
      <PageBanner title="Staff / Faculty" />

      {/* ACADEMIC STAFF */}
      <section className="relative overflow-hidden bg-white px-5 py-[60px] font-[Arial,Helvetica,sans-serif] sm:px-8 sm:py-[80px] lg:px-10 xl:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[3%] top-[48px] hidden h-[300px] w-[340px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#9AAACB_2px,transparent_2.5px)] [background-size:30px_30px] motion-reduce:animate-none md:block"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[140px] -left-[120px] h-[380px] w-[480px] rounded-full bg-[#fff4f7] blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1600px]">
          <SectionHeading>Academic Staff</SectionHeading>

          <div className="mt-6 sm:mt-8">
            <StaffTable
              label="Academic Staff"
              rows={academicStaff}
              columns={academicColumns}
            />
          </div>
        </div>
      </section>

      {/* ADMINISTRATIVE STAFF */}
      <section className="relative overflow-hidden bg-[#F7F9FC] px-5 py-[60px] font-[Arial,Helvetica,sans-serif] sm:px-8 sm:py-[80px] lg:px-10 xl:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[4%] top-[42px] hidden h-[270px] w-[320px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#9AAACB_2px,transparent_2.5px)] [background-size:30px_30px] motion-reduce:animate-none md:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1600px]">
          <SectionHeading>
            Administrative, Professional and Technical Staffs
          </SectionHeading>

          <div className="mt-6 sm:mt-8">
            <StaffTable
              label="Administrative, Professional and Technical Staff"
              rows={administrativeStaff}
              columns={administrativeColumns}
            />
          </div>
        </div>
      </section>

      {/* VACANT POSITIONS */}
      <section className="relative overflow-hidden bg-white px-5 py-[60px] font-[Arial,Helvetica,sans-serif] sm:px-8 sm:py-[80px] lg:px-10 xl:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[3%] top-[28px] hidden h-[280px] w-[340px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#9AAACB_2px,transparent_2.5px)] [background-size:30px_30px] motion-reduce:animate-none md:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1600px]">
          <SectionHeading>No. of Vacant Positions</SectionHeading>

          <div className="mt-6 sm:mt-8">
            <StaffTable
              label="Number of Vacant Positions"
              rows={vacancies}
              columns={vacancyColumns}
            />
          </div>
        </div>
      </section>
    </>
  );
}