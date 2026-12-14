import PageBanner from "@/components/common/PageBanner";

type FeeRow = {
  description: string;
  amount: string;
};

const FIRST_YEAR_FEES: FeeRow[] = [
  { description: "Admission Fee", amount: "2000" },
  { description: "Tuition Fee", amount: "50,000" },
  { description: "Examination Fee", amount: "2500" },
  {
    description:
      "Laboratory, Psychology Test, Library, Art & Craft, SUPW, Music etc.",
    amount: "3000",
  },
  { description: "Development Fee", amount: "15,000" },
  { description: "Miscellaneous Fee", amount: "2500" },
];

const SECOND_YEAR_FEES: FeeRow[] = [
  { description: "Tuition Fee", amount: "50,000" },
  { description: "Tour Fee", amount: "5,000" },
  { description: "Examination Fee", amount: "2,500" },
  { description: "Internship, Educational Kit etc.", amount: "2,500" },
  { description: "Development Fee", amount: "15,000" },
];

const SECTION_LABEL ="text-[14px] font-bold uppercase leading-[22px] tracking-[2.5px] text-brand-pink sm:text-[16px] sm:leading-[26px] sm:tracking-[3px]"

const BODY_TEXT =
  "text-[16px] font-normal leading-[28px] text-[#536176]";

function SectionLabel() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <h2 className={SECTION_LABEL}>
        Fee Structure of B.Ed Session 2023-25
      </h2>

      <span
        aria-hidden="true"
        className="h-[2px] w-[66px] shrink-0 bg-[#F01B50]"
      />
    </div>
  );
}

function FeeTable({
  year,
  rows,
}: {
  year: string;
  rows: FeeRow[];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-[20px] border border-[#E5E9F2] bg-white shadow-[0_16px_40px_rgba(0,33,105,0.08)] md:rounded-[24px]">
      <table className="w-full min-w-[680px] table-fixed border-separate border-spacing-0 text-left">
        <caption className="sr-only">
          {year} B.Ed fee structure
        </caption>

        <colgroup>
          <col className="w-[9%]" />
          <col className="w-[71%]" />
          <col className="w-[20%]" />
        </colgroup>

        <thead className="bg-brand-navy text-white">
          <tr className="h-[54px] md:h-[68px]">
            <th
              scope="col"
              className="pl-5 pr-3 text-[14px] font-bold leading-[18px] md:pl-8 md:text-[16px] md:leading-[22px] xl:text-[18px]"
            >
              S.No.
            </th>

            <th
              scope="col"
              className="px-3 text-[14px] font-bold leading-[18px] md:px-4 md:text-[16px] md:leading-[22px] xl:text-[18px]"
            >
              Details of Fee
            </th>

            <th
              scope="col"
              className="pr-5 text-right text-[14px] font-bold leading-[18px] md:pr-8 md:text-[16px] md:leading-[22px] xl:text-[18px]"
            >
              Amount in Rs.
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map(({ description, amount }, index) => (
            <tr
              key={description}
              className="h-[50px] transition-colors hover:bg-[#F8FAFC] md:h-[60px]"
            >
              <td className="border-t border-[#EDF0F5] pl-5 pr-3 text-[14px] font-semibold leading-[20px] text-[#9AAAC0] md:pl-8 md:text-[16px] md:leading-[24px]">
                {index + 1}
              </td>

              <td className="border-t border-[#EDF0F5] px-3 text-[14px] font-bold leading-[20px] text-brand-navy md:px-4 md:text-[16px] md:leading-[24px]">
                {description}
              </td>

              <td className="border-t border-[#EDF0F5] pr-5 text-right text-[14px] font-bold leading-[20px] text-[#536176] md:pr-8 md:text-[16px] md:leading-[24px]">
                {amount}
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr className="h-[62px] md:h-[72px]">
            <td
              colSpan={2}
              className="border-t border-[#EDF0F5] pr-4 text-right text-[16px] font-extrabold leading-[22px] tracking-[1.5px] text-brand-navy md:text-[20px] md:leading-[26px] md:tracking-[2px]"
            >
              TOTAL
            </td>

            <td className="border-t border-[#EDF0F5] pr-5 text-right text-[18px] font-extrabold leading-[24px] text-brand-navy md:pr-8 md:text-[22px] md:leading-[28px]">
              75,000
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default function FeeStructurePage() {
  return (
    <>
      {/* Shared Page Banner */}
      <PageBanner title="Fee structure" />

      {/* First Year Fee Structure */}
      <section className="relative overflow-hidden bg-white px-5 pb-[56px] pt-[60px] font-[Arial,Helvetica,sans-serif] md:px-8 md:pt-[90px] xl:px-[42px] xl:pt-[112px] 2xl:pt-[136px]">
        {/* Decorative Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[3%] top-[48px] hidden h-[300px] w-[340px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#9AAACB_2px,transparent_2.5px)] [--dots-step:24px] [background-size:24px_24px] motion-reduce:animate-none md:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1640px]">
          <SectionLabel />

          <div className="mx-auto w-full lg:w-[92%] 2xl:max-w-[1320px]">
            <h2 className="text-[40px] font-semibold leading-[1.2] text-brand-navy">
  First Year
</h2>
           

            <div className="mt-10 md:mt-12">
              <FeeTable
                year="First Year"
                rows={FIRST_YEAR_FEES}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Second Year Fee Structure */}
      <section className="relative overflow-hidden bg-[#F5F7FB] px-5 pb-[28px] pt-[64px] font-[Arial,Helvetica,sans-serif] md:px-8 md:pb-[40px] md:pt-[88px] xl:px-[42px] xl:pt-[112px] 2xl:pt-[136px]">
        {/* Decorative Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[3%] top-[28px] hidden h-[300px] w-[340px] animate-[dotted-pattern-move_18s_linear_infinite] bg-[radial-gradient(#F01B50_2px,transparent_2.5px)] [--dots-step:24px] [background-size:24px_24px] motion-reduce:animate-none md:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1640px]">
          <div className="mx-auto w-full lg:w-[92%] 2xl:max-w-[1320px]">
          <h2 className="text-[40px] font-semibold leading-[1.2] text-brand-navy">
  Second Year
</h2>

            <div className="mt-8 md:mt-10">
              <FeeTable
                year="Second Year"
                rows={SECOND_YEAR_FEES}
              />
            </div>

            <div className="mt-8 md:mt-10">
              <p className="inline-flex min-h-[56px] max-w-full items-center rounded-[14px] border border-[#E5E9F2] bg-white px-4 py-3 text-[14px] font-extrabold leading-[20px] text-brand-navy shadow-[0_12px_30px_rgba(0,33,105,0.08)] md:min-h-[70px] md:rounded-[16px] md:px-7 md:py-3 md:text-[18px] md:leading-[26px] xl:text-[22px] xl:leading-[30px]">
                Grand Total of First &amp; Second year = Rs. 1,50,000/-
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}