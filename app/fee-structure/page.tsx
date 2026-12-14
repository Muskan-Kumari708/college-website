import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FeeStructurePage from "@/components/FeeStructurePage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("feeStructure");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <FeeStructurePage />
      </main>
      <Footer />
    </>
  );
}