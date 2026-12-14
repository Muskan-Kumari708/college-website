import TopBar from "./TopBar";
import Navbar from "./Navbar";

// Fragment (not a div) so the Navbar can stay sticky while scrolling the page.
export default function Header() {
  return (
    <>
      <TopBar />
      <Navbar />
    </>
  );
}
