import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { SIDE_MENU_DATA, SIDE_MENU_USER_DATA } from "../utils/data";
import { UserContext } from "../context/UserContext";

const SideMenu = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);
  const [sideMenuData, setSideMenuData] = useState([]);
  const navigate = useNavigate();

  const handleClick = (route) => {
    if (route === "logout") {
      handleLogout();
      return;
    }

    navigate(route);
  };

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/login");
  };

  useEffect(() => {
    if (user) {
      setSideMenuData(
        user?.role === "admin" ? SIDE_MENU_DATA : SIDE_MENU_USER_DATA,
      );
      return () => {};
    }
  }, [user]);

  return (
    <div className="w-64 h-[calc(100vh-61px)] bg-[#0F172A] border-r border-[#334155] sticky top-15.25 z-20 text-[#E2E8F0]">
      <div className="flex flex-col items-center justify-center mb-7 pt-5">
        <div className="relative">
          <img
            className="w-20 h-20 bg-[#1E293B] rounded-full object-cover"
            src={`/avatars/avatar_12.png`}
            onError={(e) => {
              e.currentTarget.src = "https://avatar.iran.liara.run/public/12";
            }}
            alt={`Profile picture of ${user?.name || "User"}`}
          />
        </div>

        {user?.role === "admin" && (
          <div className="text-[10px] font-medium text-[#0F172A] bg-primary px-3 py-0.5 rounded mt-1">
            Admin
          </div>
        )}

        <h5 className="text-[#E2E8F0] font-medium leading-6 mt-3 ">
          {user?.name || ""}
        </h5>
        <p className="text-xs text-slate-400">{user?.email || ""}</p>
      </div>

      {sideMenuData.map((item, index) => (
        <button
          key={`menu_${index}`}
          className={`w-full flex items-center gap-4 text-[15px] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary ${
            activeMenu === item.label
              ? "text-white bg-[#1E293B] border-r-3 border-primary"
              : "text-slate-200 hover:bg-[#1E293B]"
          } py-3 px-6 mb-3 cursor-pointer rounded-r-md`}
          onClick={() => handleClick(item.path)}
          aria-current={activeMenu === item.label ? "page" : undefined}
        >
          <item.icon className="text-xl" />
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default SideMenu;
