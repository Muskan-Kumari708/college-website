import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactPage from "@/components/ContactPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("contact");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <ContactPage />
      </main>
      <Footer />
    </>
  );
}