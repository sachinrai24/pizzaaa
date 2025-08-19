
import {
  Bell,
  ChevronLeftIcon,
  CirclePercent,
  CircleUserRound,
  Home,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
const Sidebar = ({ collapsed }) => {

  const [active, setActive] = useState(0);
  const menuItems = [
    {
      name: "Home",
      icon: <Home />,
    },
    { name: "Offers", icon: <CirclePercent /> },
    { name: "Notification", icon: <Bell /> },
    { name: "Profile", icon: <CircleUserRound /> },
  ];
  const [indicatorPos, setIndicatorPos] = useState({ left: 0, width: 0 });
  const itemRefs = useRef([]);

  useEffect(() => {
    if (itemRefs.current[active]) {
      const el = itemRefs.current[active];
      setIndicatorPos({
        left: el.offsetLeft,
        width: el.offsetWidth,
      });
    }
  }, [active]);
  const [activeItem, setActiveItem] = useState(menuItems[0]?.name || "");
  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <div
        className={`hidden fixed lg:flex h-screen flex-col overflow-y-auto 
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
              <a href="#" className="text-primary text-sm underline">
                View Profile
              </a>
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
                    <button
                      onClick={() =>
                        item.subItems
                          ? toggleDropdown(item.name)
                          : setActiveItem(item.name)
                      }
                      className={`w-full flex items-center rounded-lg px-3 py-2 transition-all
                        ${
                          activeItem === item.name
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
                            activeItem === item.name
                              ? "button-bg text-primary border b-color"
                              : "text-primary"
                          }
                           ${collapsed ? "text-2xl" : ""}`}
                        >
                          {item.icon}
                        </span>
                        {!collapsed && item.name}
                      </span>
                      {!collapsed && item.subItems && (
                        <ChevronLeftIcon
                          className={`ml-2 transform transition-transform duration-300 ${
                            openDropdown === item.name ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </button>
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
      <div
        className="fixed bottom-0 left-0 right-0
  bg-[#1E1B38]/30 backdrop-blur-lg h-21
  flex justify-around py-3 lg:hidden z-50  px-4 md:px-8"
      >
        <ul className="flex w-full justify-between relative">
          {/* Floating Indicator */}
          <span
            className="absolute -top-7 w-[60px] h-[60px] rounded-full border-[6px] border-[#1E1B38] shadow-lg shadow-gray-800  bg-[#FFA726]
        duration-500 transition-all flex items-center justify-center text-white text-2xl"
            style={{
              left:
                (indicatorPos.left || 0) + (indicatorPos.width || 0) / 2 - 30, // ✅ fallback to 0
            }}
          >
            {menuItems[active]?.icon}
            <span
              className="w-6 h-4 bg-transparent absolute top-[40%] -left-[32px] rounded-tr-[11px]"
              style={{
                boxShadow: `
      1px -10px 0 #1E1B38,   /* main cutout */
      5px -12px 5px rgba(0,0,0,0.25) /* depth shadow */
    `,
              }}
            />

            <span
              className="w-6 h-4 bg-transparent absolute top-[40%] -right-[32px] rounded-tl-[11px]"
              style={{
                boxShadow: `
      -1px -10px 0 #1E1B38,   /* first cutout */
      -5px -12px 5px rgba(0,0,0,0.2) /* extra shadow for depth */
    `,
              }}
            />
          </span>

          {/* Menu Items */}
          {menuItems.map((menu, i) => (
            <li
              key={menu.name + i} // ✅ unique key
              ref={(el) => (itemRefs.current[i] = el)}
              className="relative w-[60px] h-[60px] flex flex-col justify-center text-center items-center cursor-pointer"
              onClick={() => setActive(i)}
            >
              {/* Icon */}
              <span
                className={`text-xl transition-all duration-500 ${
                  active === i
                    ? "text-white scale-125 opacity-0"
                    : "text-white/70 scale-100 opacity-100"
                }`}
              >
                {menu.icon}
              </span>

              {/* Label */}
              <span
                className={`absolute text-xs font-medium transition-all mt-2 duration-500 ${
                  active === i
                    ? "opacity-100 translate-y-5 text-red-700"
                    : "opacity-0 translate-y-8"
                }`}
              >
                {menu.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
