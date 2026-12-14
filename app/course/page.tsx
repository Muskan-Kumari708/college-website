import Header from "@/components/Header";
import Footer from "@/components/Footer";

import CourseTabs from "@/components/CourseTabs";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("course");

export default function Page() {
  return (
    <>
      <Header />
      <main>
         
        <CourseTabs />
      </main>
      <Footer />
    </>
  );
}