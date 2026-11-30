import Instagram from "../icons/Instagram";
import TikTok from "../icons/TikTok";
import Twitch from "../icons/Twitch";
import Youtube from "../icons/YouTube";

export default function Footer() {
  return (
    <>
      <div className="relative">
        <div className="h-[3px] bg-gradient-to-r from-[#79D1D5] to-[#C07D95] relative z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#79D1D5] to-[#C07D95] blur-[3px] opacity-100" />
      </div>
      <footer className="bg-gradient-to-tr from-[#208387] to-[#4f1e33] p-5 flex flex-col gap-5 items-center text-[#BCFCFF]">
        <ul className="flex gap-5">
          <li>
            <Twitch />
          </li>
          <li>
            <Youtube />
          </li>
          <li>
            <Instagram />
          </li>
          <li>
            <TikTok />
          </li>
        </ul>
        <p>Copyright © {new Date().getFullYear()} - 3moni di Ruolo</p>
      </footer>
    </>
  );
}
