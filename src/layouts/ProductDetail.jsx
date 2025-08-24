import { useEffect, useState } from "react";
import Img from "../assets/image/pizza2.png";
import {
  Star,
  Clock,
  Plus,
  Minus,
  Heart,
  Share2,
  ChevronLeft,
  Utensils,
  AlertCircle,
  X,
} from "lucide-react";
import ReviewSection from "../components/Review";

function ProductDetail() {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("medium");
  const [selectedCrust, setSelectedCrust] = useState("original");
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const slides = [
    {
      title: "PRODUCT NAME 1",
      img: Img,
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
    },
    {
      title: "PRODUCT NAME 2",
      img: Img,
      desc: "Dolor sit amet consectetur adipisicing elit...",
    },
    {
      title: "PRODUCT NAME 3",
      img: Img,
      desc: "Expedita cum nemo aspernatur expedita ea officia asperiores...",
    },
    {
      title: "PRODUCT NAME 4",
      img: Img,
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
  const product = {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    description:
      "Classic Italian pizza with fresh tomatoes, mozzarella cheese, basil, and extra virgin olive oil. Our signature dish made with love and traditional recipes.",
    price: 14.99,
    rating: 4.8,
    reviewCount: 247,
    preparationTime: "20-25 min",
    calories: "850 cal",
    image: Img,
    ingredients: [
      "Fresh tomatoes",
      "Mozzarella cheese",
      "Basil leaves",
      "Extra virgin olive oil",
      "Sea salt",
      "Organic flour",
      "Yeast",
      "Garlic",
    ],
    allergens: ["Gluten", "Dairy"],
    sizes: [
      { id: "small", name: "Small", price: 10.99, inches: '10"' },
      { id: "medium", name: "Medium", price: 14.99, inches: '12"' },
      { id: "large", name: "Large", price: 18.99, inches: '14"' },
    ],
    crusts: [
      { id: "original", name: "Original Crust", price: 0 },
      { id: "thin", name: "Thin Crust", price: 1.0 },
      { id: "glutenFree", name: "Gluten-Free", price: 2.5 },
    ],
    nutritionalInfo: {
      calories: 850,
      protein: "35g",
      carbs: "95g",
      fat: "32g",
    },
  };

  const selectedSizeObj = product.sizes.find(
    (size) => size.id === selectedSize
  );
  const selectedCrustObj = product.crusts.find(
    (crust) => crust.id === selectedCrust
  );
  const basePrice = selectedSizeObj?.price || product.price;
  const totalPrice = (basePrice + selectedCrustObj.price) * quantity;

  return (
    <div className="min-h-screen text-white overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-10 bg-gradient-to-b from-[#1E1B38] to-[#1E1B38]/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between">
        <button className="flex items-center text-gray-300 hover:text-white transition-colors p-2">
          <ChevronLeft size={20} className="mr-1" />
        </button>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`p-2 rounded-full transition-colors ${
              isFavorite
                ? "bg-red-500/20 text-red-400"
                : "bg-white/10 text-gray-300 hover:text-white"
            }`}
          >
            <Heart size={20} className={isFavorite ? "fill-current" : ""} />
          </button>
          <button className="p-2 rounded-full bg-white/10 text-gray-300 hover:text-white transition-colors">
            <Share2 size={20} />
          </button>
          <button className="p-2 rounded-full bg-white/10 text-gray-300 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-4 pb-20 flex flex-row-reverse">
        {/* Product Image */}
        <div className="relative w-[50%] h-screen overflow-hidden">
          {/* ROTATING CIRCLE */}
          <div
            className="z-50 absolute lg:-right-[220%] md:-right-[200%] md:w-[70%] -top-[50%] -right-[120%] w-[700px] h-[1200px] rounded-full transition-transform duration-700 ease-in-out"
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
                  className={` rounded-full object-cover transition-all duration-700 ${
                    active === i
                      ? "scale-125 shadow-2xl ring-4 ring-orange-500"
                      : "opacity-70"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div className="px-2">
            <span className="text-orange-400 font-medium text-sm">
              {product.category}
            </span>
            <h1 className="text-2xl font-bold mt-1 mb-2">{product.name}</h1>

            <div className="flex items-center space-x-3 mb-4">
              <div className="flex items-center">
                <div className="flex mr-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < Math.floor(product.rating)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-400"
                      }
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-300 ml-1">
                  {product.rating} ({product.reviewCount})
                </span>
              </div>
              <div className="flex items-center text-xs text-gray-300">
                <Clock size={14} className="mr-1 text-orange-400" />
                {product.preparationTime}
              </div>
            </div>
          </div>
          {/* <p className="text-gray-300 text-sm leading-relaxed">
              {product.description}
            </p> */}

          {/* Tab Navigation */}
          <div className="border-b border-white/10">
            <div className="flex space-x-4 px-4">
              <button
                onClick={() => setActiveTab("details")}
                className={`pb-3 px-1 text-sm font-medium transition-colors ${
                  activeTab === "details"
                    ? "text-orange-400 border-b-2 border-orange-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Details
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`pb-3 px-1 text-sm font-medium transition-colors ${
                  activeTab === "reviews"
                    ? "text-orange-400 border-b-2 border-orange-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Reviews
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="">
            {activeTab === "details" ? (
              <div className="space-y-4 px-4">
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center">
                    <Utensils size={18} className="mr-2 text-orange-400" />
                    Ingredients
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {product.ingredients.map((ingredient, index) => (
                      <div
                        key={index}
                        className="flex items-center text-sm text-gray-300"
                      >
                        <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-2"></div>
                        {ingredient}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                  <div className="flex items-start">
                    <AlertCircle
                      size={16}
                      className="text-orange-400 mr-2 mt-0.5 flex-shrink-0"
                    />
                    <p className="text-xs text-gray-400">
                      <span className="font-medium">Allergens:</span>{" "}
                      {product.allergens.join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <ReviewSection />
            )}
          </div>
          <div className={`${activeTab === "reviews" ? "hidden" : ""}`}>
            {/* Size Selection */}
            <div className="px-4">
              <h3 className="font-semibold text-lg mb-3">Choose Size</h3>
              <div className="grid grid-cols-3 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size.id)}
                    className={`p-3 rounded-xl border transition-all text-center ${
                      selectedSize === size.id
                        ? "border-orange-500 bg-orange-500/20"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className="font-medium text-sm">{size.name}</div>
                    <div className="text-xs text-gray-300 mt-1">
                      {size.inches}
                    </div>
                    <div className="text-orange-400 font-semibold text-sm mt-2">
                      ${size.price}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Crust Selection */}
            <div className="px-4">
              <h3 className="font-semibold text-lg mb-3">Crust Type</h3>
              <div className="grid grid-cols-3 gap-2">
                {product.crusts.map((crust) => (
                  <button
                    key={crust.id}
                    onClick={() => setSelectedCrust(crust.id)}
                    className={`p-3 rounded-xl border transition-all text-center ${
                      selectedCrust === crust.id
                        ? "border-orange-500 bg-orange-500/20"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className="font-medium text-sm">{crust.name}</div>
                    <div className="text-orange-400 font-semibold text-sm mt-2">
                      {crust.price > 0 ? `+$${crust.price}` : "Free"}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart - Sticky Bottom */}
            <div className=" bg-gradient-to-t from-[#1E1B38] to-transparent backdrop-blur-sm p-4 border-t border-white/10">
              <div className="max-w-md mx-auto">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="font-semibold text-sm">Quantity</span>
                    <div className="flex items-center space-x-2 bg-white/10 rounded-full p-1">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-1 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-semibold w-6 text-center text-sm">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-1 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-orange-400">
                      ${totalPrice.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button className="py-3 px-4 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-colors font-medium text-sm">
                    Add to Cart
                  </button>
                  <button className="py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 transition-all font-medium text-sm shadow-lg">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
