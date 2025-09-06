import React, { useState, useRef, useEffect } from "react";
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  Truck,
  Edit3,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  CreditCard,
  Shield,
  ChevronRight,
} from "lucide-react";
import axios from "axios";

const CartPage = () => {
  // const [cartItems, setCartItems] = useState([
  //   {
  //     id: 1,
  //     name: "Margherita Pizza",
  //     price: 14.99,
  //     quantity: 2,
  //     rating: 4.8,
  //     image: "",
  //     customizations: ["Extra cheese", "Thin crust"],
  //   },
  //   {
  //     id: 2,
  //     name: "Pepperoni Pizza",
  //     price: 16.99,
  //     quantity: 1,
  //     rating: 4.6,
  //     image:"",
  //     customizations: ["Extra pepperoni"],
  //   },
  // ]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const userId = localStorage.getItem("user_id"); // 👈 make sure you store user_id at login
        const response = await axios.get(
          `http://localhost:8000/api/cart/user/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        console.log(response);

        // Laravel returns products with relation -> transform for frontend
        const items = response.data.map((item) => ({
          id: item.id,
          name: item.product.name,
          price: item.product.base_price,
          quantity: item.quantity,
          rating: item.product.rating ?? 4.5,
          image: item.product.image
            ? `http://localhost:8000/storage/${item.product.image}`
            : "/placeholder-product.png",
          customizations: item.addons ? [item.addons] : [],
        }));

        setCartItems(items);
      } catch (err) {
        console.error("Error fetching cart:", err);
      }
    };

    fetchCart();
  }, []);

  const updateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await axios.put(
        `http://localhost:8000/api/cart/update/${id}`, // ✅ slash before id
        { quantity: newQuantity },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      setCartItems(
        cartItems.map((item) =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    } catch (err) {
      console.error("Failed to update cart:", err);
    }
  };

  const removeItem = async (id) => {
    try {
      await axios.delete(
        `http://localhost:8000/api/cart/delete/${id}`, // ✅ slash before id
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Failed to remove item:", err.response?.data || err);
    }
  };

  const [swipeStates, setSwipeStates] = useState({});
  const [isMobile, setIsMobile] = useState(false);
  const itemRefs = useRef({});

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = 3.99;
  const tax = subtotal * 0.08;
  const discount = 2.5;
  const total = subtotal + deliveryFee + tax - discount;

  // const updateQuantity = (id, newQuantity) => {
  //   if (newQuantity < 1) return;
  //   setCartItems(
  //     cartItems.map((item) =>
  //       item.id === id ? { ...item, quantity: newQuantity } : item
  //     )
  //   );
  // };

  // const removeItem = (id) => {
  //   setCartItems(cartItems.filter((item) => item.id !== id));
  // };

  const handleTouchStart = (id, e) => {
    if (!isMobile) return;
    const touch = e.touches[0];
    setSwipeStates((prev) => ({
      ...prev,
      [id]: { startX: touch.clientX, currentX: touch.clientX },
    }));
  };

  const handleTouchMove = (id, e) => {
    if (!isMobile) return;
    const touch = e.touches[0];
    setSwipeStates((prev) => {
      if (!prev[id]) return prev;
      const deltaX = touch.clientX - prev[id].startX;
      // Limit swipe to left only (negative values)
      const newX = Math.min(0, Math.max(-80, deltaX));
      return { ...prev, [id]: { ...prev[id], currentX: newX } };
    });
  };

  const handleTouchEnd = (id) => {
    if (!isMobile) return;
    setSwipeStates((prev) => {
      if (!prev[id]) return prev;
      // If swiped more than 50px, remove item
      if (prev[id].currentX < -50) {
        removeItem(id);
      }
      return { ...prev, [id]: 0 };
    });
  };

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  return (
    <div className="min-h-screen">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Cart Items & Delivery */}
          <div className="space-y-6">
            {/* Cart Items Card */}
            <div className="bg-white/10 rounded-3xl shadow-2xl p-3 border border-[#FFD54F]/20 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-primary flex items-center">
                  <ShoppingBag size={24} className="mr-3 text-orange-400" />
                  Order Items
                </h2>
                <span className="text-orange-400 font-bold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag
                    size={64}
                    className="mx-auto text-orange-400 mb-4 opacity-90"
                  />
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-gray-200">
                    Discover our delicious menu and add some items!
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="relative overflow-hidden rounded-2xl"
                      ref={(el) => (itemRefs.current[item.id] = el)}
                    >
                      {/* Cart Item */}
                      <div
                        className="bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/20 backdrop-blur-lg hover:border-orange-400 transition-all duration-300"
                        style={{
                          transform: `translateX(${
                            swipeStates[item.id] || 0
                          }px)`,
                          touchAction: "pan-y",
                        }}
                        onTouchStart={(e) => handleTouchStart(item.id, e)}
                        onTouchMove={(e) => handleTouchMove(item.id, e)}
                        onTouchEnd={() => handleTouchEnd(item.id)}
                      >
                        <div className="flex items-start space-x-3 sm:space-x-4">
                          {/* Product Image */}
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 xs:w-20 xs:h-20 md:w-24 md:h-24 object-cover rounded-xl border-2 border-[#FFD54F]/50 shadow-lg"
                          />

                          {/* Content */}
                          <div className="flex-1">
                            {/* Title + Rating */}
                            <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                              <h3 className="font-semibold text-primary text-base sm:text-lg md:text-xl leading-snug">
                                {item.name}
                              </h3>
                              <div className="flex items-center bg-white/10 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full backdrop-blur-md border border-white/20 text-xs sm:text-sm">
                                <Star
                                  size={12}
                                  className="text-orange-400 fill-current mr-1"
                                />
                                <span className="text-orange-400 font-semibold">
                                  {item.rating}
                                </span>
                              </div>
                            </div>

                            {/* Customizations */}
                            {item.customizations?.length > 0 && (
                              <div className="mb-2 sm:mb-3 flex flex-wrap gap-1">
                                {item.customizations.map((custom, index) => (
                                  <span
                                    key={index}
                                    className="inline-block text-primary text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-orange-400 backdrop-blur-sm"
                                  >
                                    {custom}
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Quantity & Price */}
                            <div className="flex items-center justify-between flex-wrap gap-3">
                              {/* Quantity controls */}
                              <div className="flex items-center space-x-2 sm:space-x-3 bg-[#2A2445]/70 rounded-full p-1 backdrop-blur-md border border-white/20">
                                <button
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity - 1)
                                  }
                                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center hover:bg-orange-400 hover:text-[#1E1B38] transition-all duration-200"
                                >
                                  <Minus size={14} className="text-primary" />
                                </button>
                                <span className="w-7 sm:w-8 text-center font-bold text-primary text-sm sm:text-base">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity + 1)
                                  }
                                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center hover:bg-orange-400 hover:text-[#1E1B38] transition-all duration-200"
                                >
                                  <Plus size={14} className="text-primary" />
                                </button>
                              </div>

                              {/* Price + Delete */}
                              <div className="flex items-center space-x-2 sm:space-x-4">
                                <span className="font-bold text-orange-400 text-base sm:text-lg md:text-xl">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                                <button
                                  onClick={() => removeItem(item.id)}
                                  className={`p-1.5 sm:p-2 bg-[#2A2445]/80 hover:bg-orange-400 rounded-full transition-all duration-200 transform hover:scale-110 backdrop-blur-sm border border-white/20 ${
                                    isMobile ? "hidden" : "flex"
                                  }`}
                                >
                                  <Trash2
                                    size={16}
                                    className="text-primary hover:text-[#1E1B38]"
                                  />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Delivery Information Card */}
            <div className="bg-[#2A2445]/90 rounded-3xl shadow-2xl p-6 border border-white/20 backdrop-blur-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-primary flex items-center">
                  <Truck size={24} className="mr-3 text-[#FFB300]" />
                  Delivery Details
                </h2>
                <Edit3
                  size={20}
                  className="text-[#FFB300] cursor-pointer hover:text-orange-400"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
                  <div className="flex items-start mb-3">
                    <MapPin className="text-[#FFB300] mr-3 mt-1" size={22} />
                    <div>
                      <h3 className="font-semibold text-primary mb-1">
                        Delivery Address
                      </h3>
                      <p className="text-gray-200 text-sm">
                        123 Pizza Street, Foodville
                      </p>
                      <p className="text-gray-200 text-sm">
                        CA 12345, United States
                      </p>
                    </div>
                  </div>
                  <button className="text-[#FFB300] text-sm hover:text-orange-400 font-semibold transition-colors">
                    Change address →
                  </button>
                </div>

                <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
                  <div className="flex items-start mb-3">
                    <Clock className="text-[#FFB300] mr-3 mt-1" size={22} />
                    <div>
                      <h3 className="font-semibold text-primary mb-1">
                        Delivery Time
                      </h3>
                      <p className="text-gray-200 text-sm">
                        ASAP - 30-45 minutes
                      </p>
                      <div className="flex items-center mt-1">
                        <div className="w-2 h-2 bg-[#FFD54F] rounded-full mr-2"></div>
                        <span className="text-orange-400 text-xs font-semibold">
                          On time
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="text-[#FFB300] text-sm hover:text-orange-400 font-semibold transition-colors">
                    Schedule time →
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-5 bg-white/10 rounded-2xl p-4 border border-white/20">
                <h3 className="font-semibold text-primary mb-3">
                  Contact Information
                </h3>
                <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-3 md:space-y-0">
                  <div className="flex items-center">
                    <Phone size={18} className="text-[#FFB300] mr-2" />
                    <span className="text-gray-200">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <MessageCircle size={18} className="text-[#FFB300] mr-2" />
                    <span className="text-gray-200">SMS updates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/10 rounded-3xl shadow-2xl p-6 border border-white/15 backdrop-blur-2xl lg:sticky lg:top-6">
              <h2 className="text-xl font-semibold mb-6 text-white flex items-center">
                <CreditCard size={24} className="mr-3 text-[#FFC107]" />
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center py-2 border-b border-white/20">
                  <span className="text-gray-300">
                    Subtotal ({cartItems.length} items)
                  </span>
                  <span className="text-white font-semibold">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-white/20">
                  <span className="text-gray-300">Delivery Fee</span>
                  <span className="text-white font-semibold">
                    ${deliveryFee.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-white/20">
                  <span className="text-gray-300">Tax</span>
                  <span className="text-white font-semibold">
                    ${tax.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-[#FFC107] font-semibold">Discount</span>
                  <span className="text-[#FFC107] font-semibold">
                    -${discount.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="border-t-2 border-[#FFC107]/70 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-lg">Total</span>
                  <span className="text-[#FFC107] font-bold text-2xl">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mt-1">
                  Including all taxes and fees
                </p>
              </div>

              {/* Payment Method */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 text-white">
                  Payment Method
                </h3>
                <div className="bg-white/10 rounded-2xl p-4 border border-white/20 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <CreditCard className="text-[#FFC107] mr-3" size={22} />
                      <div>
                        <p className="text-white font-medium">Credit Card</p>
                        <p className="text-gray-400 text-sm">•••• 1234</p>
                      </div>
                    </div>
                    <button className="text-[#FFC107] hover:text-[#FFD54F] transition-colors">
                      <Edit3 size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mb-6 w-full">
                <h3 className="font-semibold mb-3 text-white">Promo Code</h3>
                <div className="flex flex-col sm:flex-row w-full gap-2 sm:gap-0">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    className="outline-none w-full p-4 bg-[#2C2541] border border-white/20 text-white 
       rounded-2xl sm:rounded-l-2xl sm:rounded-r-none
       focus:ring-2 focus:ring-[#FFC107] focus:border-transparent 
       placeholder-gray-400 backdrop-blur-sm"
                  />
                  <button
                    className="w-full sm:w-auto bg-[#FFC107]/30 hover:bg-[#FFC107]/40 
       text-[#FFC107] px-6 py-3 rounded-2xl sm:rounded-r-2xl sm:rounded-l-none
       font-semibold transition-all duration-300 transform hover:scale-105 
       backdrop-blur-sm border border-[#FFC107]/40"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                className="w-full bg-gradient-to-r from-[#3B82F6] to-[#6366F1] hover:from-[#2563EB] hover:to-[#4F46E5] 
    text-white py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-blue-500/40 
    transition-all duration-300 transform hover:scale-105 mb-4 flex items-center justify-center"
              >
                Place Order • ${total.toFixed(2)}
                <ChevronRight size={22} className="ml-2" />
              </button>

              {/* Trust Badges */}
              <div className="text-center space-y-3 pt-4 border-t border-white/20">
                <div className="flex items-center justify-center text-sm text-gray-400">
                  <Shield size={18} className="text-[#FFC107] mr-2" />
                  <span>100% Secure Payment</span>
                </div>
                <div className="flex items-center justify-center text-sm text-gray-400">
                  <Clock size={18} className="text-[#FFC107] mr-2" />
                  <span>30-minute delivery guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Star component for ratings
const Star = ({ size, className }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
};

export default CartPage;
