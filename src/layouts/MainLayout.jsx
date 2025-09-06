import { useState, useEffect } from "react";
import { ChevronLeft } from "lucide-react";
import Header from "./Header";
import Sidebar from "../components/Sidebar";
import Footer from "./Footer";

export const MainLayout = ({
  content,
  footer,
  header,
  sidebar,
  headerheading,
  headertitle,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  // detect screen size once on mount
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setCollapsed(false);
      } else if (window.innerWidth >= 768) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#232047] to-[#151329] flex pb-15 md:pb-0">
      {/* Sidebar Wrapper */}
      {sidebar && (
        <div
          className={`fixed z-40 bottom-0 left-0 h-21 md:h-screen w-full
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
      )}

      {/* Main Content */}
      <main
        className={` min-h-screen w-full overflow-y-auto transition-all duration-500
          ${collapsed ? "md:ml-40 lg:ml-40" : "md:ml-64 lg:ml-72"}`}
      >
        {/* ✅ Sticky Header */}
        {header && (
          <div className="fixed md:static z-50 top-0 left-0 w-full">
            <Header headerheading={headerheading} headertitle={headertitle} />
          </div>
        )}

        {/* Page Content */}
        <div className="lg:mx-4 mx-2 mt-24 md:mt-5 sm:mx-6 my-8">{content}</div>

        {/* Footer */}
        {footer && <Footer />}
      </main>
    </div>
  );
};
