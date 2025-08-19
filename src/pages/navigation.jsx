import React, { useState } from "react";
import { Home, User, MessageCircle, Camera, Settings } from "lucide-react"; // using lucide-react icons

const BottomNavigation = () => {
  const [active, setActive] = useState(0);

  const navItems = [
    { icon: <Home />, label: "Home" },
    { icon: <User />, label: "Profile" },
    { icon: <MessageCircle />, label: "Message" },
    { icon: <Camera />, label: "Photos" },
    { icon: <Settings />, label: "Settings" },
  ];

  return (
    <div className=" fixed bottom-0 w-[400px] h-[70px] bg-gradient-to-r from-blue-500 to-pink-500 rounded-xl flex justify-center items-center">
      <ul className="flex w-[350px]">
        {navItems.map((item, i) => (
          <li
            key={i}
            onClick={() => setActive(i)}
            className={`relative w-[70px] h-[70px] flex flex-col justify-center items-center cursor-pointer transition-all duration-500 ${
              active === i ? "text-white" : "text-white/70"
            }`}
          >
            {/* Icon */}
            <span
              className={`text-xl transition-all duration-500 ${
                active === i ? "-translate-y-8" : "translate-y-0"
              }`}
            >
              {item.icon}
            </span>

            {/* Text */}
            <span
              className={`absolute text-xs transition-all duration-500 ${
                active === i ? "opacity-100 translate-y-3" : "opacity-0 translate-y-5"
              }`}
            >
              {item.label}
            </span>

            {/* Circle Outline */}
            <span
              className={`absolute w-[50px] h-[50px] rounded-full border border-white transition-all duration-500 ${
                active === i ? "-translate-y-9 scale-100" : "-translate-y-9 scale-0"
              }`}
            />
          </li>
        ))}

        {/* Indicator */}
        <div
          className="absolute -top-8 w-[70px] h-[70px] rounded-full border-[6px] border-[#06021b] bg-gradient-to-r from-blue-500 to-pink-500 transition-transform duration-500"
          style={{
            transform: `translateX(calc(70px * ${active}))`,
          }}
        > 
        <span>{}</span>
          <div className="absolute top-1/2 -left-[22px] w-[20px] h-[20px] bg-transparent rounded-tr-[20px] shadow-[1px_-10px_0_#06021b]" />
          {/* Right Cut */}
          <div className="absolute top-1/2 -right-[22px] w-[20px] h-[20px] bg-transparent rounded-tl-[20px] shadow-[-1px_-10px_0_#06021b]" />
        </div>
      </ul>
    </div>
  );
};

export default BottomNavigation;
