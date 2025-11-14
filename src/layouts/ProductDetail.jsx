import { useEffect, useState } from "react";
import Img from "../assets/image/pizza2.png";
import {
  Star,
  Clock,
  Plus,
  Minus,
  Heart,
  Share2,
  Utensils,
  AlertCircle,
  X,
  Slash,
} from "lucide-react";
import ReviewSection from "../components/Review";
import ProductList from "../components/Product";
import ToppingsCard from "./Topping";
import axios from "axios";
import { useParams } from "react-router";
import RelatedProducts from "../components/RelatedProducts";

function ProductDetail() {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("medium");
  const [selectedCrust, setSelectedCrust] = useState("original");
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [selectedToppings, setSelectedToppings] = useState([]);

  let [newproduct, setNewProduct] = useState(null);
  let [newimages, setnewimages] = useState([]);

  const slides = [
    {
      title: "PRODUCT NAME 1",
      img: Img,
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
    },
    {
      title: "PRODUCT NAME 2",
      img: "https://static.vecteezy.com/system/resources/thumbnails/023/778/455/small/ai-generative-ai-generated-realistic-illustration-of-tasty-italian-pizza-family-dinner-graphic-art-photo.jpg",
      desc: "Dolor sit amet consectetur adipisicing elit...",
    },
    {
      title: "PRODUCT NAME 3",
      img: "https://static.vecteezy.com/system/resources/thumbnails/023/809/530/small/a-flying-burger-with-all-the-layers-ai-generative-free-photo.jpg",
      desc: "Expedita cum nemo aspernatur expedita ea officia asperiores...",
    },
    {
      title: "PRODUCT NAME 4",
      img: "https://img.freepik.com/premium-photo/pizza-margherita-with-tomato-basil-isolated-white-background_77835-6287.jpg",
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

  const handleToppingChange = (toppings, quantities) => {
    setSelectedToppings(toppings);
    setToppingQuantities(quantities);
  };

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
  const { id } = useParams();
  useEffect(() => {
    if (!id) return;
    axios
      .get(`http://localhost:8000/api/Products/${id}`)
      .then((res) => {
        setNewProduct(res.data.data);
        setnewimages(res.data.data.images || []);
        console.log(res.data.data);
      })
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  useEffect(() => {
    if (newproduct) {
      console.log("Updated product state:", newproduct);
      console.log(newimages);
    }
  }, [newproduct]);

  // Selected size + crust objects (from static product, for fallback)
  const selectedSizeObj = product.sizes.find((s) => s.id === selectedSize);
  const selectedCrustObj = product.crusts.find((c) => c.id === selectedCrust);

  // ✅ Base price logic: Prefer backend price if available
  const basePrice = newproduct
    ? newproduct.discounted_price ?? newproduct.base_price
    : selectedSizeObj?.price || 0;

  const crustPrice = selectedCrustObj ? selectedCrustObj.price : 0;

  const totalPrice = (basePrice + crustPrice) * quantity;
  // const selectedSizeObj = product.sizes.find((s) => s.id === selectedSize);
  // const selectedCrustObj = product.crusts.find((c) => c.id === selectedCrust);

  // const basePrice = selectedSizeObj
  //   ? selectedSizeObj.base_price
  //   : newproduct?.base_price;
  // const crustPrice = selectedCrustObj ? selectedCrustObj.price : 0;

  // const totalPrice = (basePrice + crustPrice) * quantity;

  return (
    <div className="min-h-screen text-white overflow-hidden">
      {/* Navigation */}
      <nav className=" md:hidden sticky top-0 z-30 bg-gradient-to-b from-[#1E1B38] to-[#1E1B38]/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between">
        <div></div>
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

      <div className="container mx-auto pb-3 flex-col md:flex-row-reverse relative">
        {/* Product Image */}
        <div className="w-full overflow-hidden flex justify-center">
          {/* ROTATING CIRCLE */}
          <div
            className="absolute custome-postion -top-[20%] w-[700px] h-[700px] md:h-[900px] md:w-[900px] lg:h-[1200px] rounded-full transition-transform duration-700 ease-in-out"
            style={{ transform: ` rotate(${rotate}deg) ` }}
          >
            {newimages.map((slide, i) => (
              <div
                key={i}
                className="absolute w-full h-full flex justify-center items-start z-10"
                style={{ transform: ` rotate(${i * rotateAdd}deg) ` }}
              >
                <img
                  src={slide.url}
                  alt={slide.id}
                  className={`lg:rotate-180 w-60 h-60 md:w-70 md:h-70 lg:w-80 lg:h-80 rounded-full object-cover transition-all duration-700 rotate-90 ${
                    active === i ? "" : ""
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6 relative z-20">
          <div className="px-4 pt-4">
            <div className="flex flex-col gap-5 lg:gap-11">
              {/* Category + Name */}
              <div>
                {newproduct ? (
                  <span className="inline-block bg-orange-500/10 text-orange-400 font-medium text-xs px-3 py-1 rounded-full">
                    {newproduct?.category}
                  </span>
                ) : (
                  <span>Loading...</span>
                )}

                <h1 className="text-2xl font-bold mt-2 mb-3 text-white">
                  {newproduct?.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < Math.floor(product.rating)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-500"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-300">
                    {product.rating} / 5
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="text-3xl font-extrabold text-orange-400">
                <sup className="text-primary">₹ </sup>
                {newproduct
                  ? newproduct.discounted_price ?? newproduct.base_price
                  : product.sizes.find((s) => s.id === selectedSize)?.price}
              </div>

              {/* Slice Info */}
              <div className="">
                <div className="">
                  <span className="text-gray-300 font-semibold text-[12px]">
                    Diameter / Portion
                  </span>
                  <div className="text-orange-400 font-semibold text-2xl">
                    <div className="flex items-center gap-2">
                      {/* Diameter */}
                      <span>
                        {product.sizes.find((s) => s.id === selectedSize)
                          ?.inches ?? ""}
                      </span>

                      {/* Slash icon */}
                      <Slash size={14} className="-rotate-20 text-gray-400" />

                      {/* Slices */}
                      <span>
                        {selectedSize === "small"
                          ? 4
                          : selectedSize === "medium"
                          ? 6
                          : selectedSize === "large"
                          ? 8
                          : "-"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Size Selection */}
          <div className="px-4 mt-2">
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
                </button>
              ))}
            </div>
          </div>

          {/* Crust Selection */}
          <div className="px-4">
            {/* <h3 className="font-semibold text-lg mb-3">Crust Type</h3>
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
                      {crust.price > 0 ? +$${crust.price} : "Free"}
                    </div>
                  </button>
                ))}
              </div>
            </div> */}

            <div className="w-full border-t">
              <h3 className="my-2 mt-4 font-semibold text-2xl text-black">
                Descrption
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {newproduct?.description}
              </p>
              {/* Quantity and Add to Cart - Sticky Bottom */}
              <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#1E1B38] to-transparent backdrop-blur-sm p-4 border-t border-white/10 md:static md:bg-none md:border-t-0 md:backdrop-blur-none">
                <div className="max-w-md mx-auto md:max-w-full">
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
                        ₹{totalPrice.toFixed(2)}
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
            </div>
          </div>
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
                {newproduct?.content?.map((ingredient, index) => (
                  <div
                    key={index}
                    className="flex items-center text-sm text-gray-300"
                  >
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-2"></div>
                    {ingredient.name ? ingredient.name : ingredient}
                  </div>
                )) || (
                  <p className="text-gray-400 text-sm">
                    Loading ingredients...
                  </p>
                )}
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
          <div className="space-y-4 px-4">
            <ReviewSection />
          </div>
        )}
      </div>
      <div className="mt-8">
        <ToppingsCard productId={id} />
      </div>

      <div className="mt-8">
        <RelatedProducts productId={id} />
      </div>
    </div>
  );
}

export default ProductDetail;
