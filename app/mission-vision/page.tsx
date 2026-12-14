import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MissionVisionPage from "@/components/MissionVisionPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("missionVision");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <MissionVisionPage />
      </main>
      <Footer />
    </>
  );
}