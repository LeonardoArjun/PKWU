import SearchBar from "./searchBar";
import { ReactNode } from "react";
import logo from "@/public/img/LOGO telkom.png";
import profile from "@/public/img/profile.jpg";
type SidebarProps = {
  children: ReactNode;
};

export default function navbar({ children }: SidebarProps) {
  return (
    <div>
      {" "}
      <nav className="bg-[#C60606] flex items-center justify-between text-white w-full h-[80] px-10">
        {" "}
        <img
          src={logo.src}
          alt="Logo"
          className="h-15 drop-shadow-[0_0_1px_white]"
        />
        <SearchBar />{" "}
        <img src={profile.src} alt="Profile" className=" rounded-full h-15 " />
      </nav>
      <div className="min-h-screen">{children}</div>
    </div>
  );
}
