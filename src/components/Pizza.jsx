import { useState, useEffect } from "react";

const PizzaSlider = () => {
  const slides = [
    {
      title: "PRODUCT NAME 1",
      img: "https://media.istockphoto.com/id/1442417585/photo/person-getting-a-piece-of-cheesy-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=k60TjxKIOIxJpd4F4yLMVjsniB4W1BpEV4Mi_nb4uJU=",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
    },
    {
      title: "PRODUCT NAME 2",
      img: "https://media.istockphoto.com/id/1442417585/photo/person-getting-a-piece-of-cheesy-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=k60TjxKIOIxJpd4F4yLMVjsniB4W1BpEV4Mi_nb4uJU=",
      desc: "Dolor sit amet consectetur adipisicing elit...",
    },
    {
      title: "PRODUCT NAME 3",
      img: "https://media.istockphoto.com/id/1442417585/photo/person-getting-a-piece-of-cheesy-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=k60TjxKIOIxJpd4F4yLMVjsniB4W1BpEV4Mi_nb4uJU=",
      desc: "Expedita cum nemo aspernatur expedita ea officia asperiores...",
    },
    {
      title: "PRODUCT NAME 4",
      img: "https://media.istockphoto.com/id/1442417585/photo/person-getting-a-piece-of-cheesy-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=k60TjxKIOIxJpd4F4yLMVjsniB4W1BpEV4Mi_nb4uJU=",
      desc: "Possimus perspiciatis debitis aliquam cum nemo aspernatur...",
    },
  ];

  const [active, setActive] = useState(0);
  const [rotate, setRotate] = useState(0);
  const rotateAdd = 360 / slides.length;

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
    setRotate((prev) => prev + rotateAdd);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-screen bg-gradient-to-r from-gray-800 to-black overflow-hidden">
      {/* ROTATING CIRCLE */}
      <div
        className="absolute -top-[50%] -right-[60%] w-[1200px] h-[1200px] rounded-full transition-transform duration-700 ease-in-out"
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute w-full h-full flex justify-center items-start"
            style={{ transform: `rotate(${i * rotateAdd}deg)` }}
          >
            <img
              src={slide.img}
              alt={slide.title}
              className={`w-52 h-52 rounded-full object-cover transition-all duration-700 ${
                active === i
                  ? "scale-125 shadow-2xl ring-4 ring-orange-500"
                  : "opacity-70"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PizzaSlider;
