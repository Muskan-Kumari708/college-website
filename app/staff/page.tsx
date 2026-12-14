import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StaffFacultyPage from "@/components/StaffFacultyPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("staff");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <StaffFacultyPage />
      </main>
      <Footer />
    </>
  );
}