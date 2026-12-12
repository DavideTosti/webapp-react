import { useAuth0 } from "@auth0/auth0-react";
import NavLinkFlagEffect from "../style/NavLinkFlagEffect";

const homeFlag = {
  base: "#79D1D5",
  glow: "#BCFCFF",
  text: "#BCFCFF",
  particles: ["#79D1D5", "#BCFCFF", "#00696D", "#429EA2"],
};

const avventureFlag = {
  base: "#C07D95",
  glow: "#FFECF0",
  text: "#fbb2cb",
  particles: ["#C07D95", "#FBB2CB", "#87607A", "#DD97B0"],
};

export default function Header() {
  const { logout, isAuthenticated } = useAuth0();

  return (
    <>
      <header className="bg-gradient-to-br from-[#208387] to-[#4f1e33] px-5 py-2 flex justify-between items-center flex flex-col gap-3">
        <div className="flex items-center gap-5">
          <div className="flex felx-row gap-5">
            <img src="/assets/logo.png" alt="immagine-logo" className="w-30 " />
            <h1 className="titolo primario">3Moni di Ruolo</h1>
          </div>
          <nav>
            <ul className="flex items-center justify-center gap-5">
              <li>
                <NavLinkFlagEffect to="/" flagColor={homeFlag}>
                  Homepage
                </NavLinkFlagEffect>
              </li>
              <li>
                <NavLinkFlagEffect to="/avventure" flagColor={avventureFlag}>
                  Avventure
                </NavLinkFlagEffect>
              </li>
            </ul>
          </nav>
        </div>
        {isAuthenticated && <button onClick={logout}>Logout</button>}
      </header>
      <div className="relative">
        <div className="h-[3px] bg-gradient-to-r from-[#79D1D5] to-[#C07D95] relative z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#79D1D5] to-[#C07D95] blur-[3px] opacity-100" />
      </div>
    </>
  );
}
