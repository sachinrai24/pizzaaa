import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useState, useRef, useEffect } from "react";

export default function CustomSwiper() {
  const swiperRef = useRef(null);
  
  const slides = [
    {
      title: "Delicious Pizza",
      img: "https://i.pinimg.com/736x/cc/b2/6f/ccb26fa04cc4c45856fd63d0ab4cab70.jpg",
    },
    {
      title: "Tasty Burger",
      img: "https://cdn.grabon.in/gograbon/images/category/1546252575451.png",
    },
    {
      title: "Refreshing Drinks",
      img: "https://product-assets.faasos.io/eatsure_cms/production/cf00ca3f-1e3c-40df-a5e7-c5e297e27312.jpg",
    },
    {
      title: "Hot Pasta",
      img: "https://i.pinimg.com/736x/a5/77/a1/a577a1d30853d67ff3810a00d5d83dfa.jpg",
    },
    {
      title: "Crispy Fries",
      img: "https://img.pikbest.com/templates/20240801/delicious-pizza-offer-post-design_10693072.jpg!sw800",
    },
    {
      title: "Fresh Salad",
      img: "https://www.dominos.co.in/blog/wp-content/uploads/2022/12/Blog-Banner-2.jpg",
    },
  ];

  

  // Add a unique class to this swiper instance
  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.swiper.el.classList.add('custom-food-swiper');
    }
  }, []);

  return (
    <div className="custom-swiper-container">
      <Swiper
        ref={swiperRef}
        modules={[A11y, Autoplay]}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        speed={800}
        centeredSlides={true}
        spaceBetween={24}
        className="w-full h-80 md:h-96 custom-food-swiper" // Added unique class
        breakpoints={{
          0: { slidesPerView: 1 },
          480: { slidesPerView: 1 },
          768: { 
            slidesPerView: 1.2,
          },
          1024: { 
            slidesPerView: 1.5,
          },
          1440: { 
            slidesPerView: 2,
          },
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="flex items-center justify-center">
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-gradient-to-br from-gray-100 to-gray-200 transition-all duration-500">
              
              <img
                src={slide.img}
                alt={slide.title}
                className={`w-full h-full object-fit transition-opacity duration-300`}
              />

              {/* Title overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <h3 className="text-xl font-bold text-white drop-shadow-md">{slide.title}</h3>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      <style >{`
        /* Target only this specific swiper with the custom class */
        .custom-food-swiper {
          padding: 20px 0;
        }
        
        /* Style for previous and next slides - scoped to this swiper */
        .custom-food-swiper .swiper-slide {
          transition: all 0.4s ease;
          opacity: 0.6;
          transform: scale(0.85);
        }
        
        /* Style for active slide - scoped to this swiper */
        .custom-food-swiper .swiper-slide-active {
          opacity: 1;
          transform: scale(1);
          z-index: 2;
        }
        
        /* Style for slides adjacent to active - scoped to this swiper */
        .custom-food-swiper .swiper-slide-next,
        .custom-food-swiper .swiper-slide-prev {
          opacity: 0.4;
          transform: scale(0.9);
        }
        
        .custom-swiper-container {
          width: 100%;
          margin: 0 auto;
        }
        
        @media (min-width: 768px) {
          .custom-swiper-container {
            max-width: 100%;
          }
        }
        
        @media (min-width: 1024px) {
          .custom-swiper-container {
            max-width: 100%;
          }
        }
        
        @media (min-width: 1440px) {
          .custom-swiper-container {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
}