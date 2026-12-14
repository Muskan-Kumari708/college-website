import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Resources from "@/components/Resources";
import Legacy from "@/components/Legacy";
import Notices from "@/components/Notices";
import Footer from "@/components/Footer";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata("home");

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Resources />
        <Legacy />
        <Notices />
      </main>
      <Footer />
    </>
  );
}