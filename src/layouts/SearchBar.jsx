// layouts/SearchBar.js
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import FilterSidebar from "../components/Fillter";
import { useNavigate } from "react-router";

export default function SearchBar({ onSearch, onFilterChange }) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    const query = new URLSearchParams(window.location.search);
    if (value) {
      query.set("search", value);
    } else {
      query.delete("search");
    }
    navigate(`/FilterPage?${query.toString()}`);
  };

  return (
    <>
      <div className="lg:w-[90%] mx-auto mb-8">
        <div className="w-full mx-auto lg:px-4 bg-white/10 backdrop-blur-xl border border-white/20 lg:p-5 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.3)]">
          <div className="flex items-center gap-3 w-full">
            <div className="relative w-full flex items-center lg:gap-2">
              <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300"
              />

              <input
                type="text"
                placeholder="Search anything..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-white/5 border border-white/20 
                     pl-10 pr-12 py-3 text-white placeholder-gray-400 
                     rounded-xl focus:outline-none focus:ring-2 
                     focus:ring-[#5A4FCF]/70 focus:border-[#5A4FCF]/50 
                     transition-all duration-300 shadow-inner"
              />

              <button
                onClick={() => setOpen(true)}
                className="absolute right-2 top-1/2 -translate-y-1/2 
                     flex items-center justify-center
                     bg-gradient-to-r from-[#5A4FCF] to-[#6B60E0] 
                     text-white rounded-lg shadow-md transition-all duration-300
                     w-9 h-9 
                     lg:static lg:translate-y-0 lg:w-auto lg:h-auto lg:px-5 lg:py-2"
              >
                <SlidersHorizontal size={18} />
                <span className="hidden lg:block lg:ml-2 text-sm">Filters</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <FilterSidebar open={open} setOpen={setOpen} onFilterChange={onFilterChange} />
    </>
  );
}