import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChairpersonPage from "@/components/ChairpersonPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("chairperson");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <ChairpersonPage />
      </main>
      <Footer />
    </>
  );
}