import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfrastructurePage from "@/components/InfrastructurePage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("infrastructure");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <InfrastructurePage />
      </main>
      <Footer />
    </>
  );
}