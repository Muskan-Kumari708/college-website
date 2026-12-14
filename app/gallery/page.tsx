import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GalleryPage from "@/components/GalleryPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("gallery");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <GalleryPage />
      </main>
      <Footer />
    </>
  );
}