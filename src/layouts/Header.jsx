import { ChevronDown, MapPin, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

const Header = ({headerheading,headertitle}) => {
  const [activeItem, setActiveItem] = useState(null); // "location" | "order"

  return (
    <>
      <header className="sticky top-0 w-full z-50">
        {/* Wrapper with relative for overlay */}
        <div className="relative h-20 flex items-center px-6 lg:px-12 w-full border-b border-white/10 shadow-lg">
          {/* Glassmorphism overlay (acts like ::before) */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md pointer-events-none"></div>

          {/* Actual Content */}
          <div className="flex justify-between items-center w-full relative z-10">
            {/* Left Section -> Profile Picture */}
            <div className="lg:hidden items-center gap-3">
              <img
                src="https://via.placeholder.com/40" // replace with user profile img
                alt="Profile"
                className="w-10 h-10 rounded-full border border-gray-600 object-cover"
              />
            </div>

            {/* Middle Section */}
            <div className="flex-col hidden lg:flex">
              <p className="font-light text-[13px] text-gray-300 uppercase tracking-wide">
                {headerheading ? headerheading : "Food Menu"}
              </p>
              <h4 className="text-lg font-semibold text-white">
                {headertitle ? headertitle : "See All Our Dishes"}
              </h4>
            </div>

            {/* Right Section */}
            <div className="flex gap-6 items-center">
              {/* Location (only visible on lg+) */}
              <div
                onClick={() => setActiveItem("location")}
                className={`hidden lg:flex gap-2 items-center px-4 py-2 rounded-xl cursor-pointer transition relative z-20
                ${
                  activeItem === "location"
                    ? "bg-white/20 backdrop-blur-lg border border-white/30 text-white shadow-md"
                    : "text-gray-300 hover:bg-white/10 hover:backdrop-blur-md hover:text-white"
                }`}
              >
                <MapPin className="h-5 w-5" />
                <p className="font-semibold text-[16px] flex items-center gap-1">
                  Jalalabad <ChevronDown className="h-4 w-4" />
                </p>
              </div>

              {/* Divider (only on lg+) */}
              <div className="h-6 w-[1px] bg-gray-600 hidden lg:block" />

              {/* Orders -> Right side */}
              <Link to={'/carts'}>
              <div
                onClick={() => setActiveItem("order")}
                className={`flex items-center justify-center p-3 lg:px-4 lg:py-2 rounded-full lg:rounded-xl cursor-pointer transition relative z-20
                ${
                  activeItem === "order"
                    ? "bg-white/20 backdrop-blur-lg border border-white/30 text-white shadow-md"
                    : "text-gray-300 hover:bg-white/10 hover:backdrop-blur-md hover:text-white"
                }`}
              >
                <ShoppingCart className="h-5 w-5" />
                {/* Show text only on lg+ */}
                <h4 className="font-semibold hidden lg:block ml-2">My Order</h4>
              </div>
              </Link>
            </div>
          </div>
        </div>

        {/* thin glass border bottom */}
        <hr className="w-full border-white/10" />
      </header>
    </>
  );
};

export default Header;
