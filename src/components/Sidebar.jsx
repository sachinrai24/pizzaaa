import {
  Bell,
  CirclePercent,
  CircleUserRound,
  Home,
  Settings,
  Utensils,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";

const Sidebar = ({ collapsed }) => {
  // ✅ Unified menu array (for both desktop + mobile)
  const menuItems = [
    { name: "Home", icon: Home, path: "/home" },
    { name: "Menu", icon: Utensils , path: "/menu" },  
    { name: "Offers", icon: CirclePercent, path: "/offers" },
    { name: "Notification", icon: Bell, path: "/notifications" },
    { name: "Profile", icon: CircleUserRound, path: "/profile" },
  ];

  const location = useLocation();
  const itemsRef = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [positionX, setPositionX] = useState(0);

  // Sync activeIndex with current route
  useEffect(() => {
    const idx = menuItems.findIndex((item) => item.path === location.pathname);
    if (idx !== -1) setActiveIndex(idx);
  }, [location.pathname]);

  // Move the floating circle on mobile
  useEffect(() => {
    if (itemsRef.current[activeIndex]) {
      setPositionX(itemsRef.current[activeIndex].offsetLeft);
    }
  }, [activeIndex]);

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <div
        className={`hidden md:flex h-screen flex-col overflow-y-auto 
          ${collapsed ? "w-40" : "w-72"} 
          bg-[#1E1B38]/90 backdrop-blur-lg border-r border-[#5F4B8B]/30 
          rounded-tr-2xl transition-all duration-300`}
      >
        {/* Header */}
        <div className="flex justify-between items-center h-20 px-4 w-full">
          <div className="w-full">
            <h1 className="text-2xl font-bold text-[#F5F5F5] text-center">
              Eat<span className="Highlights">Easy</span>
            </h1>
          </div>
        </div>
        <hr className="w-full border-gray-700" />

        {/* Content */}
        <div className="flex-1 flex flex-col p-4 justify-center">
          {/* User Profile */}
          <div
            className={`flex items-center gap-4 mb-10 ${
              collapsed ? "flex-col" : "flex-row"
            }`}
          >
            <div className="border border-gray-50 rounded-full p-2">
              <div className="w-9 h-9 rounded-full bg-[#5F4B8B] flex items-center justify-center text-[#FFB300] font-bold">
                RF
              </div>
            </div>
            <div>
              <p className="text-[#F5F5F5] font-medium">Robert Fox</p>
              <Link to="/profile" className="text-primary text-sm underline">
                View Profile
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1">
            <div className="mb-8">
              <h3 className="text-xs uppercase text-[#5F4B8B] tracking-wider mb-4 px-2">
                MENU
              </h3>
              <ul className="space-y-2">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.path}
                      className={`w-full flex items-center rounded-lg px-3 py-2 transition-all
                        ${
                          location.pathname === item.path
                            ? "Highlights"
                            : "text-primary hover:bg-[#5F4B8B]/30"
                        }
                        ${
                          collapsed
                            ? "justify-center hover:bg-transparent"
                            : "justify-between"
                        }
                      `}
                    >
                      <span className="flex items-center">
                        <span
                          className={`mr-3 border p-2 bg-[#5F4B8B]/30 rounded-xl ${
                            location.pathname === item.path
                              ? "button-bg text-primary border b-color"
                              : "text-primary"
                          }
                           ${collapsed ? "text-2xl" : ""}`}
                        >
                          <item.icon size={20} />
                        </span>
                        {!collapsed && item.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Footer */}
          {!collapsed && (
            <div className="pt-4 border-t border-[#5F4B8B]/20">
              <p className="text-[#5F4B8B] text-xs text-center">
                © 2023 EatEasy | v2.5.0
              </p>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE BOTTOM NAV */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full md:hidden">
        <nav
          className="relative text-primary"
          style={{
            "--w-h-item": "70px",
          }}
        >
          {/* Nav Items */}
          <ul className="grid grid-cols-5 [grid-template-rows:var(--w-h-item)] justify-between m-0 p-0">
            {menuItems.map((item, index) => (
              <li
                key={index}
                ref={(el) => (itemsRef.current[index] = el)}
                onClick={() => setActiveIndex(index)}
                className={` flex justify-center items-center text-xl transition-all duration-300 cursor-pointer ${
                  activeIndex === index
                    ? "-translate-y-2 text-transparent"
                    : "text-[#fffff]"
                }`}
              >
                <Link to={item.path}>
                  <item.icon size={24} strokeWidth={2}/>
                </Link>
              </li>
            ))}
          </ul>

          {/* Effect Background */}
          <div className="absolute left-0 bottom-0 w-full h-[calc(var(--w-h-item)+10px)] -z-10 overflow-hidden">
            {/* Left Side */}
            <div
              className="absolute left-0 bottom-0 h-[var(--w-h-item)] 
        bg-[#1e1b3880] backdrop-blur-md rounded-tr-[30px] 
        transition-all duration-500 ease-in-out border-t border-white/20"
              style={{
                width: `calc(${positionX}px - 10px)`,
              }}
            />

            {/* Right Side */}
            <div
              className="absolute bottom-0 right-0 h-[var(--w-h-item)] 
        bg-[#1e1b3880] backdrop-blur-md rounded-tl-[30px] 
        transition-all duration-500 ease-in-out border-t border-white/20"
              style={{
                width: `calc(100% - ${positionX}px - var(--w-h-item) - 10px)`,
              }}
            />

            {/* Moving Circle */}
            <div
              className="absolute bg-[#1e1b3880] backdrop-blur-lg 
        rounded-full shadow-[0_8px_25px_rgba(0,0,0,0.4)] 
        transition-transform duration-500 ease-in-out flex justify-center items-center 
        border border-white/20"
              style={{
                transform: `translateX(${positionX}px)`,
                height: "var(--w-h-item)",
                width: "var(--w-h-item)",
              }}
            >
              {/* Active Icon inside circle */}
              {activeIndex !== null &&
                (() => {
                  const ActiveIcon = menuItems[activeIndex].icon;
                  return (
                    <ActiveIcon
                      size={28}
                      strokeWidth={2}
                      className="text-[#ffb300] drop-shadow-[0_0_8px_rgba(255,179,0,0.8)]"
                    />
                  );
                })()}

              {/* Bottom Shadow Effect */}
              <div
                className="absolute left-[-10px] right-[-10px] bottom-[-10px] h-full rounded-full 
          border-b border-white/20"
                style={{
                  boxShadow: "0 50px 0 30px rgba(30,27,56,0.5)",
                }}
              />
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
