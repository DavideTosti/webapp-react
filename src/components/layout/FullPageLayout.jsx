import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { Outlet } from "react-router";
export default function FullPageLayout() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
