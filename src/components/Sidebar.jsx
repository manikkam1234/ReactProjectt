import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppProvider.jsx";
import { Home, QrCode, User, Clock4, ChevronDown } from "lucide-react";

const baseLinkClass = "font-light text-sm flex items-center gap-3 rounded-xl px-4 py-2.5 transition hover:bg-green-100 tracking-wider";
const normalLinkClass = `${baseLinkClass} text-white hover:text-[#42794A]`;
const activeClass = "bg-green-100 text-[#42794A] border-r-3 border-green-300";

export default function Sidebar() {
  const { closeSidebar } = useApp();
 
  return (
    <nav className="h-[95%] flex flex-col justify-between rounded-xl overflow-hidden">
      {/* Top green area with links */}
      <div className="bg-[#42794A] flex-1 flex flex-col p-4 space-y-3 overflow-y-auto">
        <NavLink
          end
          to="/"
          onClick={closeSidebar}
          className={({isActive}) => isActive ? `${baseLinkClass} ${activeClass}` : normalLinkClass}
        >
          <Home className="w-5 h-5" /> Home
        </NavLink>
        <NavLink
          to="/qr"
          onClick={closeSidebar}
          className={({isActive}) => isActive ? `${baseLinkClass} ${activeClass}` : normalLinkClass}
        >
          <QrCode className="w-5 h-5" /> QR
        </NavLink>
        <NavLink
          to="/history"
          onClick={closeSidebar}
          className={({isActive}) => isActive ? `${baseLinkClass} ${activeClass}` : normalLinkClass}
        >
          <Clock4 className="w-5 h-5" /> History
          <ChevronDown className="w-4 h-4 ml-auto" />
        </NavLink>
        <NavLink
          to="/profile"
          onClick={closeSidebar}
          className={({isActive}) => isActive ? `${baseLinkClass} ${activeClass}` : normalLinkClass}
        >
          <User className="w-5 h-5" /> Profile
        </NavLink>
      </div>
      {/* Bottom white area for logo */}
      <div className="bg-white flex justify-center p-2 rounded-b-xl border border-[#42794A]">
        <img src="/logo/BharatConnectLogo.png" alt="Sidebar Bottom" className="w-22 h-auto" />
      </div>
    </nav>
  );
}