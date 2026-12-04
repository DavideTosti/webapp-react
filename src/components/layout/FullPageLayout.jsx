import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
export default function FullPageLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-[#002021]  py-20 px-10 flex flex-col items-center gap-5 primario">
        <Outlet />
      </main>
      <ToastContainer position="bottom-right" theme="dark" />
      <Footer />
    </div>
  );
}
