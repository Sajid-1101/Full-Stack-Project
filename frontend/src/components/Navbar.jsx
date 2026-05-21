import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import SideMenu from "./SideMenu";

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  return (
    <div className="flex gap-5 bg-[#0F172A] border border-b border-[#334155] backdrop-blur-[2px] py-4 px-7 sticky top-0 z-30">
      <button
        className="block lg:hidden text-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-primary p-1 rounded-md"
        onClick={() => setOpenSideMenu(!openSideMenu)}
        aria-label={openSideMenu ? "Close menu" : "Open menu"}
        aria-expanded={openSideMenu}
      >
        {openSideMenu ? (
          <HiOutlineX className="text-2xl" />
        ) : (
          <HiOutlineMenu className="text-2xl" />
        )}
      </button>

      <h2 className="text-lg font-medium text-[#E2E8F0]">Shift Management App</h2>

      {openSideMenu && (
        <div className="fixed top-15.25 -ml-4 bg-[#1E293B] border border-[#334155] shadow-xl shadow-black/20 rounded-xl">
          <SideMenu activeMenu={activeMenu} />
        </div>
      )}
    </div>
  );
};

export default Navbar;
