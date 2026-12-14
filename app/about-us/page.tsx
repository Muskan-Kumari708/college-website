import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutUsPage from "@/components/AboutUsPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("about");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <AboutUsPage />
      </main>
      <Footer />
    </>
  );
}