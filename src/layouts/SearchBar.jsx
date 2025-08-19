import { Search, SlidersHorizontal } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="w-[90%] mx-auto mb-8">
      <div className="w-full mx-auto px-4 bg-white/10 backdrop-blur-lg border border-white/20 p-5 rounded-2xl">
        <div className="flex items-center gap-2">
          {/* Input with search button inside */}
          <div className="w-full relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-white/5 border border-white/20 
                         px-4 pr-12 py-3 text-white placeholder-gray-400 
                         rounded-xl focus:outline-none focus:ring-2 
                         focus:ring-[#5A4FCF]/60 shadow-inner"
            />

            {/* Search Button (centered vertically) */}
            <button
              className="absolute inset-y-0 right-3 flex items-center justify-center 
                         p-2 rounded-lg text-white hover:bg-white/10 transition"
            >
              <Search size={20} />
            </button>
          </div>

          {/* Filter Button */}
          <button
            className="flex items-center gap-2 bg-[#5A4FCF]/80 text-white 
                       px-4 py-2 rounded-xl hover:bg-[#6B60E0] transition"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>
        </div>
      </div>
    </div>
  );
}
