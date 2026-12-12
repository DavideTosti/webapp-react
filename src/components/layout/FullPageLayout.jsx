import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
import Alert from "../ui/Alert";

import { useAuth0 } from "@auth0/auth0-react";

export default function FullPageLayout() {
  const { isAuthenticated } = useAuth0();
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-[#002021]  py-20 px-10 flex flex-col items-center gap-5 primario">
        {isAuthenticated && (
          <Alert>Accesso effettuato come Amministratore </Alert>
        )}
        <Outlet />
      </main>
      <ToastContainer position="bottom-right" theme="dark" />
      <Footer />
    </div>
  );
}
