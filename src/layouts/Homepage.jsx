import { useState, useEffect } from "react";
import { ChevronLeft } from "lucide-react";
import Header from "./Header";
import Sidebar from "../components/Sidebar";
import Swiper from "./Swiper";
import SearchBar from "./SearchBar";
import CateSwiper from "../components/CateSwiper";
import ProductList from "../components/Product";

export const Homepage = () => {
  const [collapsed, setCollapsed] = useState(false);

  // 👇 detect screen size once on mount
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        // lg breakpoint → expanded by default
        setCollapsed(false);
      } else if (window.innerWidth >= 768) {
        // md breakpoint → collapsed by default
        setCollapsed(true);
      } else {
        // mobile (sm) → treat like collapsed (bottom nav style)
        setCollapsed(false);
      }
    };

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#232047] to-[#151329] flex">
      {/* Sidebar Wrapper */}
      <div
        className={`
          fixed z-40 bottom-0 left-0 h-21 md:h-screen w-full
          lg:top-0 lg:bottom-0
          transition-all duration-500 ease-in-out
          ${collapsed ? "md:w-40 lg:w-40" : "md:w-64 lg:w-72"} 
        `}
      >
        {/* Collapse Toggle (show from md up) */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex absolute z-50 -right-4 top-28 border border-[#232047] rounded-full bg-[#232047] shadow-md shadow-gray-900 p-1"
        >
          <ChevronLeft
            className={`w-7 h-7 text-white transform transition-transform duration-300 ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Sidebar Content */}
        <div
          className="h-full w-full md:bg-[#1E1B38]/90 md:backdrop-blur-lg md:border-t md:border-r md:border-[#5F4B8B]/30 
           md:rounded-tr-3xl md:overflow-hidden"
        >
          <Sidebar collapsed={collapsed} />
        </div>
      </div>

      {/* Main Content */}
      <main
        className={`flex-1 min-h-screen w-full overflow-y-auto transition-all duration-500
          ${collapsed ? "md:ml-40 lg:ml-40" : "md:ml-64 lg:ml-72"}`}
      >
        
        <Header />
        <div className="lg:mx-4 mx-2 mt-2 sm:mx-6 my-8">
          <SearchBar />
          <Swiper />
          <CateSwiper/>
          <ProductList/>
          <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-[#5F4B8B]/20 p-6 sm:p-8 shadow-xl">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] mb-2">
              Welcome back, Robert!
            </h1>
            <p className="text-[#B8B2FF] mb-6 text-sm sm:text-base">
              Here's what's happening with your orders today
            </p>

            <button className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-gradient-to-r from-[#FFA726] to-[#FFB300] rounded-lg text-[#1E1B38] font-bold hover:shadow-lg transition-all">
              Place New Order
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
