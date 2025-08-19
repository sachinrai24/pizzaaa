import { useEffect, useRef } from "react";
import { Home, Tag, Bell, User } from "lucide-react";

const MagicNav = () => {
  const indicatorRef = useRef(null);
  const curveRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const navItems = navRef.current.querySelectorAll(".nav-item");

    function activateItem(el) {
      navItems.forEach((item) => item.classList.remove("active"));
      el.classList.add("active");

      // Find index
      const index = [...navItems].indexOf(el);

      // Move floating circle
      const circleX = `calc(${(index + 0.5) * 25}% - 1.75rem)`;
      indicatorRef.current.style.left = circleX;

      // Move curve
      const curveX = (index + 0.5) * 25;
      curveRef.current.setAttribute(
        "d",
        `M0,0 Q${curveX - 12},0 ${curveX},20 Q${curveX + 12},0 100,0 L100,100 L0,100 Z`
      );

      // Update icon inside circle
      indicatorRef.current.innerHTML = el.querySelector("svg").outerHTML;
    }

    // Default active = Home
    activateItem(navItems[0]);

    navItems.forEach((item) => {
      item.addEventListener("click", () => activateItem(item));
    });

    return () => {
      navItems.forEach((item) =>
        item.removeEventListener("click", () => activateItem(item))
      );
    };
  }, []);

  return (
    <div className="fixed bottom-0 left-0 w-full flex justify-center">
      <div
        ref={navRef}
        className="relative bg-transparent w-full max-w-md h-20 flex items-center justify-around"
      >
        {/* Background with Curve */}
        <svg
          className="absolute bottom-0 left-0 w-full h-20"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            ref={curveRef}
            d="M0,0 Q50,0 50,20 Q50,0 100,0 L100,100 L0,100 Z"
            fill="white"
            stroke="lightgray"
            strokeWidth="0.5"
          />
        </svg>

        {/* Magic Floating Circle */}
        <div
          ref={indicatorRef}
          className="absolute -top-6 w-14 h-14 bg-green-600 rounded-full shadow-lg transition-all duration-500 ease-in-out flex items-center justify-center text-white"
        ></div>

        {/* Nav Items */}
        <div className="nav-item flex flex-col items-center justify-center cursor-pointer text-gray-400">
          <Home className="w-6 h-6" />
          <span className="text-xs mt-1">Home</span>
        </div>

        <div className="nav-item flex flex-col items-center justify-center cursor-pointer text-gray-400">
          <Tag className="w-6 h-6" />
          <span className="text-xs mt-1">Offers</span>
        </div>

        <div className="nav-item flex flex-col items-center justify-center cursor-pointer text-gray-400">
          <Bell className="w-6 h-6" />
          <span className="text-xs mt-1">Notification</span>
        </div>

        <div className="nav-item flex flex-col items-center justify-center cursor-pointer text-gray-400">
          <User className="w-6 h-6" />
          <span className="text-xs mt-1">Profile</span>
        </div>
      </div>
    </div>
  );
};

export default MagicNav;
