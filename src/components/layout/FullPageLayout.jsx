import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { Outlet } from "react-router";
export default function FullPageLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-[#002021] text-[#d4f3f5ff] py-20 px-10 flex flex-col items-center gap-5">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
