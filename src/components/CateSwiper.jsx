import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const CateSwiper = () => {
  const slides = [
    {
      title: "Pizza",
      img: "https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/6527c6592e928-Pizza%20Hd%20png.png",
    },
     {
      title: "Pizza",
      img: "https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/6527c6592e928-Pizza%20Hd%20png.png",
    },
     {
      title: "Colddrink",
      img: "https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/6527c6592e928-Pizza%20Hd%20png.png",
    },
     {
      title: "Pizza",
      img: "https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/6527c6592e928-Pizza%20Hd%20png.png",
    },
  ];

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
  loop={slides.length > 8} // only loop if enough slides
  autoplay={{
    delay: 2500,
    disableOnInteraction: false,
  }}
  navigation={{
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  }}
  breakpoints={{
    320: { slidesPerView: 3, spaceBetween: 12, loop: slides.length > 4 },
    480: { slidesPerView: 4, spaceBetween: 15, loop: slides.length > 6 },
    768: { slidesPerView: 5, spaceBetween: 18, loop: slides.length > 8 },
    1024: { slidesPerView: 5, spaceBetween: 20, loop: slides.length > 8 },
    1280: { slidesPerView: 8, spaceBetween: 24, loop: slides.length > 8 },
  }}
>

        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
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
                  src={slide.img}
                  alt={slide.title}
                  className="lg:w-25 lg:h-25 h-16 w-16 object-contain drop-shadow-md"
                />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-gray-100 drop-shadow">
                {slide.title}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CateSwiper;
