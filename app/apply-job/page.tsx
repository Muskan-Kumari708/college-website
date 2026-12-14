import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApplyJobPage from "@/components/ApplyJobPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("applyJob");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <ApplyJobPage />
      </main>
      <Footer />
    </>
  );
}