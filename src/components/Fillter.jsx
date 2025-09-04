import { useState, useEffect, useRef, useCallback } from "react";
import { X, ChevronDown, ChevronUp, Star, Filter } from "lucide-react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router";

function FilterContent({ mobile, onChange }) {
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(5000);
  const minGap = 100;
  const rangeRef = useRef(null);

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedSort, setSelectedSort] = useState(null);
  const [openSection, setOpenSection] = useState({
    categories: true,
    price: true,
    ratings: true,
    sort: true,
  });

  const navigate = useNavigate();
  const location = useLocation();

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const resCate = await axios.get("http://localhost:8000/api/category");
        setCategories(resCate.data);
        setLoadingCategories(false);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cateParam = params.get("categories");
    if (cateParam) {
      setSelectedCategories(cateParam.split(",").map((id) => Number(id)));
    }
    if (params.get("min_price")) setMin(Number(params.get("min_price")));
    if (params.get("max_price")) setMax(Number(params.get("max_price")));
    if (params.get("rating")) setSelectedRating(params.get("rating"));
    if (params.get("sort")) setSelectedSort(params.get("sort"));
  }, [location.search]);

  useEffect(() => {
    const query = new URLSearchParams();

    if (selectedCategories.length > 0) {
      query.set("categories", selectedCategories.join(","));
    }
    if (min > 0) {
      query.set("min_price", min);
    }
    if (max < 5000) {
      query.set("max_price", max);
    }
    if (selectedRating) {
      query.set("rating", selectedRating);
    }
    if (selectedSort) {
      query.set("sort", selectedSort);
    }

    if (location.pathname === "/FilterPage") {
      navigate(`/FilterPage?${query.toString()}`, { replace: true });
    }
  }, [min, max, selectedCategories, selectedRating, selectedSort, location.pathname, navigate]);

  const handleMinChange = useCallback((e) => {
    const value = parseInt(e.target.value);
    if (value <= max - minGap) {
      setMin(value);
    }
  }, [max, minGap]);

  const handleMaxChange = useCallback((e) => {
    const value = parseInt(e.target.value);
    if (value >= min + minGap) {
      setMax(value);
    }
  }, [min, minGap]);

  const handleMinDrag = useCallback((e) => {
    e.preventDefault();
    const slider = rangeRef.current;
    if (!slider) return;

    const sliderRect = slider.getBoundingClientRect();
    const sliderWidth = sliderRect.width;
    const sliderLeft = sliderRect.left;

    const handleMove = (moveEvent) => {
      const clientX = moveEvent.clientX || (moveEvent.touches && moveEvent.touches[0].clientX);
      if (!clientX) return;

      let percentage = (clientX - sliderLeft) / sliderWidth;
      percentage = Math.max(0, Math.min(1, percentage));
      const newValue = Math.round(percentage * 5000);

      if (newValue <= max - minGap) {
        setMin(newValue);
      }
    };

    const handleUp = () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("touchmove", handleMove);
      document.removeEventListener("mouseup", handleUp);
      document.removeEventListener("touchend", handleUp);
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("touchmove", handleMove, { passive: false });
    document.addEventListener("mouseup", handleUp);
    document.addEventListener("touchend", handleUp);
  }, [max, minGap]);

  const handleMaxDrag = useCallback((e) => {
    e.preventDefault();
    const slider = rangeRef.current;
    if (!slider) return;

    const sliderRect = slider.getBoundingClientRect();
    const sliderWidth = sliderRect.width;
    const sliderLeft = sliderRect.left;

    const handleMove = (moveEvent) => {
      const clientX = moveEvent.clientX || (moveEvent.touches && moveEvent.touches[0].clientX);
      if (!clientX) return;

      let percentage = (clientX - sliderLeft) / sliderWidth;
      percentage = Math.max(0, Math.min(1, percentage));
      const newValue = Math.round(percentage * 5000);

      if (newValue >= min + minGap) {
        setMax(newValue);
      }
    };

    const handleUp = () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("touchmove", handleMove);
      document.removeEventListener("mouseup", handleUp);
      document.removeEventListener("touchend", handleUp);
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("touchmove", handleMove, { passive: false });
    document.addEventListener("mouseup", handleUp);
    document.addEventListener("touchend", handleUp);
  }, [min, minGap]);

  const toggleCategory = useCallback(
    (categoryId) => {
      setSelectedCategories((prev) => {
        let updated;

        if (prev.includes(categoryId)) {
          updated = prev.filter((c) => c !== categoryId);
        } else {
          updated = [...prev, categoryId];
        }

        const query = new URLSearchParams();
        if (updated.length > 0) {
          query.set("categories", updated.join(","));
        }

        navigate(`/FilterPage?${query.toString()}`);
        return updated;
      });
    },
    [navigate]
  );

  const toggleSection = useCallback((section) => {
    setOpenSection((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setMin(0);
    setMax(5000);
    setSelectedCategories([]);
    setSelectedRating(null);
    setSelectedSort(null);
  }, []);

  useEffect(() => {
    const currentFilters = {
      min_price: min,
      max_price: max,
      categories: selectedCategories,
      rating: selectedRating,
      sort: selectedSort,
    };
    onChange(currentFilters);
  }, [min, max, selectedCategories, selectedRating, selectedSort, onChange]);

  return (
    <div
      className={`p-4 space-y-6 ${
        mobile ? "max-h-[70vh] overflow-y-auto" : "overflow-y-auto"
      }`}
    >
      <div className="bg-white/5 rounded-xl p-4">
        <button
          className="flex items-center justify-between w-full text-white font-semibold"
          onClick={() => toggleSection("categories")}
        >
          <span>Categories</span>
          {openSection.categories ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {openSection.categories && (
          <div className="mt-3 flex flex-wrap gap-2">
            {loadingCategories ? (
              <p className="text-gray-400">Loading...</p>
            ) : (
              categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 ${
                    selectedCategories.includes(cat.id)
                      ? "bg-orange-500 text-white border-orange-600 shadow-md"
                      : "bg-white/10 hover:bg-white/20 text-white border-white/20 hover:border-white/40"
                  }`}
                >
                  {cat.name}
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <div className="bg-white/5 rounded-xl p-4">
        <button
          className="flex items-center justify-between w-full text-white font-semibold"
          onClick={() => toggleSection("price")}
        >
          <span>Price Range</span>
          {openSection.price ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {openSection.price && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-4 px-2">
              <div className="bg-white/10 rounded-lg py-2 px-4 text-center min-w-[100px]">
                <div className="text-xs text-gray-300">Min</div>
                <div className="text-white font-bold">${min}</div>
              </div>
              <div className="text-white mx-2">-</div>
              <div className="bg-white/10 rounded-lg py-2 px-4 text-center min-w-[100px]">
                <div className="text-xs text-gray-300">Max</div>
                <div className="text-white font-bold">${max}</div>
              </div>
            </div>

            <div className="relative w-full max-w-sm mx-auto h-8" ref={rangeRef}>
              {/* Background track */}
              <div className="absolute w-full h-2 bg-white/20 rounded-full top-1/2 -translate-y-1/2 pointer-events-none"></div>
              
              {/* Active range */}
              <div
                className="absolute h-2 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full top-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                  left: `${(min / 5000) * 100}%`,
                  width: `${((max - min) / 5000) * 100}%`,
                }}
              ></div>

              {/* Hidden input for minimum */}
              <input
                type="range"
                min="0"
                max="5000"
                value={min}
                onChange={handleMinChange}
                className="absolute w-full h-2 top-1/2 -translate-y-1/2 opacity-0 z-30 cursor-pointer"
              />
              
              {/* Hidden input for maximum */}
              <input
                type="range"
                min="0"
                max="5000"
                value={max}
                onChange={handleMaxChange}
                className="absolute w-full h-2 top-1/2 -translate-y-1/2 opacity-0 z-30 cursor-pointer"
              />

              {/* Visible minimum thumb */}
              <div
                className="absolute h-5 w-5 bg-orange-500 rounded-full cursor-grab shadow-md z-20 transition-transform active:scale-110 active:cursor-grabbing"
                style={{
                  left: `${(min / 5000) * 100}%`,
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
                onMouseDown={handleMinDrag}
                onTouchStart={handleMinDrag}
              ></div>

              {/* Visible maximum thumb */}
              <div
                className="absolute h-5 w-5 bg-orange-500 rounded-full cursor-grab shadow-md z-20 transition-transform active:scale-110 active:cursor-grabbing"
                style={{
                  left: `${(max / 5000) * 100}%`,
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
                onMouseDown={handleMaxDrag}
                onTouchStart={handleMaxDrag}
              ></div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white/5 rounded-xl p-4">
        <button
          className="flex items-center justify-between w-full text-white font-semibold"
          onClick={() => toggleSection("ratings")}
        >
          <span>Ratings</span>
          {openSection.ratings ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {openSection.ratings && (
          <div className="mt-3 space-y-3 text-gray-300">
            {[
              { value: "4★ & above", stars: 4 },
              { value: "3★ & above", stars: 3 },
              { value: "2★ & above", stars: 2 },
            ].map((r, i) => (
              <label
                key={i}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
              >
                <input
                  type="radio"
                  name={`rating-${mobile ? "mobile" : "desktop"}`}
                  checked={selectedRating === r.value}
                  onChange={() => setSelectedRating(r.value)}
                  className="accent-[#FF7B00]"
                />
                <div className="flex items-center">
                  {[...Array(5)].map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={16}
                      className={
                        starIndex < r.stars
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-500"
                      }
                    />
                  ))}
                </div>
                <span className="text-sm">{r.value}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white/5 rounded-xl p-4">
        <button
          className="flex items-center justify-between w-full text-white font-semibold"
          onClick={() => toggleSection("sort")}
        >
          <span>Sort By</span>
          {openSection.sort ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {openSection.sort && (
          <div className="mt-3 space-y-3 text-gray-300">
            {["Price: Low to High", "Price: High to Low", "Popularity", "Highest Rated"].map(
              (s, i) => (
                <label
                  key={i}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <input
                    type="radio"
                    name={`sort-${mobile ? "mobile" : "desktop"}`}
                    checked={selectedSort === s}
                    onChange={() => setSelectedSort(s)}
                    className="accent-[#FF7B00]"
                  />
                  <span className="text-sm">{s}</span>
                </label>
              )
            )}
          </div>
        )}
      </div>

      <button
        onClick={clearFilters}
        className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors border border-white/20"
      >
        Clear All Filters
      </button>
    </div>
  );
}

export default function FilterSidebar({ open, setOpen, onFilterChange }) {
  const [filters, setFilters] = useState({});

  const handleFiltersChange = useCallback(
    (newFilters) => {
      setFilters(newFilters);
      if (onFilterChange) {
        onFilterChange(newFilters);
      }
    },
    [onFilterChange]
  );

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fadeIn"
        />
      )}

      <div
        className={`hidden lg:block fixed top-0 right-0 h-full w-80 
          bg-gradient-to-br from-[#2a255f] to-[#1c1838] 
          shadow-2xl transform transition-transform duration-300 z-50 
          ${open ? "translate-x-0" : "translate-x-full"} 
          border-l border-white/10 overflow-y-auto`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Filter size={20} className="text-orange-400" />
            <h2 className="text-xl font-bold text-white">Filters</h2>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg hover:bg-white/10 text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <FilterContent mobile={false} onChange={handleFiltersChange} />
      </div>

      <div
        className={`lg:hidden fixed bottom-0 left-0 w-full 
          bg-gradient-to-br from-[#2a255f] to-[#1c1838] 
          rounded-t-2xl shadow-2xl transform transition-transform duration-300 z-50 
          ${open ? "translate-y-0" : "translate-y-full"} 
          border-t border-white/10`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Filter size={20} className="text-orange-400" />
            <h2 className="text-xl font-bold text-white">Filters</h2>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg hover:bg-white/10 text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <FilterContent mobile={true} onChange={handleFiltersChange} />

        <div className="sticky bottom-0 p-4 bg-gradient-to-t from-[#2a255f] to-transparent">
          <button
            onClick={() => setOpen(false)}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium shadow-lg hover:shadow-orange-500/20 transition-all"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
}