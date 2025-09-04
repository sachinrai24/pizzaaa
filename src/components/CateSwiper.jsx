import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";

const CateSwiper = () => {
  const [categories, setCategories] = useState([]);
  // const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Initialize navigate

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const resCate = await axios.get("http://localhost:8000/api/category");
        setCategories(resCate.data);
        // setLoading(false);
      } catch (error) {
        console.error("Error fetching categories:", error);
        // setLoading(false);
      }
    };
    fetchCategories();
  }, []);

    const handleCategoryClick = (categoryId, categoryName) => {
    // Clear any existing filters and set only the selected category
    navigate(`/FilterPage?categories=${categoryId}&name=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="w-full mb-5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-left text-gray-200 drop-shadow-lg">
          Popular Categories
        </h2>
        <div className="flex gap-2 sm:gap-3">
          <button
            className="swiper-button-prev !static 
      w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8
      flex items-center justify-center
      rounded-xl bg-white/20 backdrop-blur-md text-gray-200 
      hover:bg-white/30 transition text-xs"
          >
            hello
          </button>

          <button
            className="swiper-button-next !static 
      w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8
      flex items-center justify-center
      rounded-xl bg-white/20 backdrop-blur-md text-gray-200 
      hover:bg-white/30 transition text-xs"
          />
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination, A11y, Autoplay]}
        spaceBetween={20}
        slidesPerView={8}
        loop={categories.length > 8} // only loop if enough slides
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        breakpoints={{
          320: { slidesPerView: 3, spaceBetween: 12, loop: categories.length > 4 },
          480: { slidesPerView: 4, spaceBetween: 15, loop: categories.length > 6 },
          768: { slidesPerView: 5, spaceBetween: 18, loop: categories.length > 8 },
          1024: { slidesPerView: 5, spaceBetween: 20, loop: categories.length > 8 },
          1280: { slidesPerView: 8, spaceBetween: 24, loop: categories.length > 8 },
        }}
      >
        {categories.map((category, index) => (
          <SwiperSlide key={index}>
            <div
              onClick={() => handleCategoryClick(category.id, category.name)}
              className={`flex flex-col items-center rounded-2xl
    bg-white/20 backdrop-blur-xl border border-[#5F4B8B]/20 p-4 shadow-xl
    transition-all duration-300 hover:shadow-[0_0_20px_#5F4B8B]`}
            >
              <div
                className="w-18 h-18 lg:w-28 lg:h-28 flex items-center justify-center 
      rounded-full overflow-hidden bg-gray-400/20 backdrop-blur-sm 
      border border-gray-500/30 mb-3"
              >
                <img
                    src={category.image ? `http://localhost:8000/storage/${category.image}` : "fallback.png"}
                  alt={category.name}
                  className="lg:w-25 lg:h-25 h-16 w-16 object-contain drop-shadow-md"
                />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-gray-100 drop-shadow">
                {category.name}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CateSwiper;
