import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PrincipalPage from "@/components/PrincipalPage";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("principal");

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <PrincipalPage />
      </main>
      <Footer />
    </>
  );
}