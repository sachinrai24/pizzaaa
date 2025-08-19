import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function CustomSwiper() {
  const slides = [
    {
      title: "Delicious Pizza",
      desc: "Freshly baked with cheese & toppings.",
      img: "https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/6527c6592e928-Pizza%20Hd%20png.png",
    },
    {
      title: "Tasty Burger",
      desc: "Juicy patty with crispy fries.",
      img: "https://dummyimage.com/400x300/000/fff&text=Burger",
    },
    {
      title: "Refreshing Drinks",
      desc: "Cool beverages to enjoy.",
      img: "https://dummyimage.com/400x300/111/fff&text=Drinks",
    },
    {
      title: "Hot Pasta",
      desc: "Creamy Italian delight.",
      img: "https://dummyimage.com/400x300/222/fff&text=Pasta",
    },
    {
      title: "Crispy Fries",
      desc: "Golden & crunchy potato fries.",
      img: "https://dummyimage.com/400x300/333/fff&text=Fries",
    },
    {
      title: "Fresh Salad",
      desc: "Healthy & green for your diet.",
      img: "https://dummyimage.com/400x300/444/fff&text=Salad",
    },
  ];

  return (
    <Swiper
      modules={[A11y, Autoplay]}
      loop={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      speed={800}
      slidesPerView={3} // only 3 slides visible
      centeredSlides={true} // keep active in the center
      spaceBetween={0}
      className="w-full h-80 custom-swiper"
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index} className="transition-all duration-500">
          <div className="flex flex-col lg:flex-row items-center justify-between shadow-lg rounded-2xl p-6 h-72 gap-4 bg-gray-100 text-gray-800 swiper-slide-content overflow-hidden">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left mb-4 lg:mb-0">
              <h4 className="text-sm text-gray-500">Product of the day</h4>
              <h2 className="text-2xl font-bold mb-2">{slide.title}</h2>
              <p className="text-lg font-semibold text-gray-600">$10.00</p>
            </div>

            {/* Right Image */}
            <div className="flex-1 flex justify-center lg:justify-end relative">
              <div className="absolute w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>
              <img
                src={slide.img}
                alt={slide.title}
                className="relative w-48 h-48 object-cover rounded-full"
                style={{
                  boxShadow: `
                        0 0 0 20px rgba(128,128,128,0.6),   /* first border (dark) */
                        0 0 0 40px rgba(128,128,128,0.4),   /* second border */
                        0 0 0 60px rgba(128,128,128,0.25),  /* third border */
                        0 0 0 80px rgba(128,128,128,0.15),  /* fourth border */
                        0 0 0 100px rgba(128,128,128,0.1),  /* fifth border */
                        0 0 0 120px rgba(128,128,128,0.05)  /* sixth border */
                        `,
                }}
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
