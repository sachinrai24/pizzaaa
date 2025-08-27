import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  ChevronRight,
  MapPin,
  CreditCard,
  Clock,
  Truck,
  Shield,
  Star,
  Edit3,
  Phone,
  MessageCircle,
} from "lucide-react";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Margherita Pizza",
      price: 14.99,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300&h=200&fit=crop",
      customizations: ["Extra cheese", "Thin crust"],
      rating: 4.8
    },
    {
      id: 2,
      name: "Garlic Bread",
      price: 4.99,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=300&h=200&fit=crop",
      customizations: ["Extra garlic"],
      rating: 4.5
    }
  ]);

  const deliveryFee = 2.99;
  const taxRate = 0.08;
  const discount = 3.00;
  const [isMobile, setIsMobile] = useState(false);
  const [swipeStates, setSwipeStates] = useState({});
  const swipeStartX = useRef(0);
  const swipeCurrentX = useRef(0);
  const itemRefs = useRef({});

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  // Handle swipe actions
  const handleTouchStart = (id, e) => {
    if (!isMobile) return;
    
    swipeStartX.current = e.touches[0].clientX;
    swipeCurrentX.current = 0;
    
    // Close other open swipes
    setSwipeStates(prev => {
      const newState = {...prev};
      Object.keys(newState).forEach(key => {
        if (key !== id.toString()) newState[key] = 0;
      });
      return newState;
    });
  };

  const handleTouchMove = (id, e) => {
    if (!isMobile) return;
    
    swipeCurrentX.current = swipeStartX.current - e.touches[0].clientX;
    
    // Limit swipe distance to 80px
    if (swipeCurrentX.current > 80) swipeCurrentX.current = 80;
    if (swipeCurrentX.current < 0) swipeCurrentX.current = 0;
    
    setSwipeStates(prev => ({
      ...prev,
      [id]: -swipeCurrentX.current
    }));
  };

  const handleTouchEnd = (id) => {
    if (!isMobile) return;
    
    // If swiped more than 40px, keep it open, otherwise close
    if (swipeCurrentX.current > 40) {
      setSwipeStates(prev => ({
        ...prev,
        [id]: -80
      }));
    } else {
      setSwipeStates(prev => ({
        ...prev,
        [id]: 0
      }));
    }
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
    setSwipeStates(prev => {
      const newState = {...prev};
      delete newState[id];
      return newState;
    });
  };

  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tax - discount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E1B38] to-[#2D2A4A]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#5F4B8B]/70 to-[#6F5B9B]/70 backdrop-blur-md shadow-2xl border-b border-white/10 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button className="mr-4 p-2 hover:bg-[#6F5B9B]/30 rounded-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
                <ArrowLeft size={22} className="text-[#F5F5F5]" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-[#F5F5F5]">Your Cart</h1>
                <p className="text-[#D1D1D1] text-sm">Review and place your order</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-[#FFA726]/20 text-[#FFA726] px-3 py-1 rounded-full text-sm font-bold flex items-center backdrop-blur-sm border border-[#FFA726]/30">
                <ShoppingBag size={16} className="mr-1" />
                {cartItems.length} items
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Column - Cart Items & Delivery */}
          <div className="space-y-6">
            {/* Cart Items Card */}
            <div className="bg-[#5F4B8B]/20 rounded-3xl shadow-2xl p-2 border border-white/10 backdrop-blur-md">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-[#F5F5F5] flex items-center">
                  <ShoppingBag size={24} className="mr-3 text-[#FFA726]" />
                  Order Items
                </h2>
                <span className="text-[#FFB300] font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag size={64} className="mx-auto text-[#FFB300] mb-4 opacity-80" />
                  <h3 className="text-xl font-medium text-[#F5F5F5] mb-2">Your cart is empty</h3>
                  <p className="text-[#D1D1D1]">Discover our delicious menu and add some items!</p>
                </div>
              ) : (
                <div className="space-y-5">
                  {cartItems.map((item) => (
                    <div 
                      key={item.id} 
                      className="relative overflow-hidden rounded-2xl"
                      ref={el => itemRefs.current[item.id] = el}
                    >
                      {/* Swipe to delete area (mobile only) */}
                      <div 
                        className={`absolute right-0 top-0 h-full w-20 bg-red-500/90 flex items-center justify-center rounded-r-2xl transition-all duration-300 ${isMobile ? '' : 'hidden'}`}
                        onClick={() => removeItem(item.id)}
                        style={{ 
                          opacity: Math.abs(swipeStates[item.id] || 0) > 0 ? 1 : 0,
                          transform: `translateX(${swipeStates[item.id] || 0}px)`
                        }}
                      >
                        <Trash2 size={24} className="text-white" />
                      </div>
                      
                      {/* Cart Item */}
                      <div 
                        className="bg-[#6F5B9B]/30 rounded-2xl p-2 border border-white/10 hover:border-[#FFA726]/30 transition-all duration-300"
                        style={{ 
                          transform: `translateX(${swipeStates[item.id] || 0}px)`,
                          touchAction: 'pan-y'
                        }}
                        onTouchStart={(e) => handleTouchStart(item.id, e)}
                        onTouchMove={(e) => handleTouchMove(item.id, e)}
                        onTouchEnd={() => handleTouchEnd(item.id)}
                      >
                        <div className="flex items-start space-x-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-xl border-2 border-[#FFA726]/50 shadow-lg"
                          />
                          
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-semibold text-[#F5F5F5] text-lg">{item.name}</h3>
                              </div>
                              <div className="flex items-center bg-[#5F4B8B]/30 px-2 py-1 rounded-full backdrop-blur-sm">
                                <Star size={14} className="text-[#FFB300] fill-current mr-1" />
                                <span className="text-[#FFB300] text-sm font-medium">{item.rating}</span>
                              </div>
                            </div>
                            
                            {item.customizations && item.customizations.length > 0 && (
                              <div className="mb-3">
                                {item.customizations.map((custom, index) => (
                                  <span
                                    key={index}
                                    className="inline-block bg-[#5F4B8B]/30 text-[#FFB300] text-xs px-3 py-1 rounded-full mr-2 mb-1 border border-[#FFA726]/30"
                                  >
                                    {custom}
                                  </span>
                                ))}
                              </div>
                            )}
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3 bg-[#5F4B8B]/30 rounded-full p-1 backdrop-blur-sm">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#FFA726] hover:text-[#1E1B38] transition-all duration-200"
                                >
                                  <Minus size={16} className="text-[#F5F5F5]" />
                                </button>
                                <span className="w-8 text-center font-bold text-[#F5F5F5]">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#FFA726] hover:text-[#1E1B38] transition-all duration-200"
                                >
                                  <Plus size={16} className="text-[#F5F5F5]" />
                                </button>
                              </div>
                              
                              <div className="flex items-center space-x-4">
                                <span className="font-bold text-[#FFB300] text-lg">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                                {/* Trash button visible on desktop, hidden on mobile */}
                                <button
                                  onClick={() => removeItem(item.id)}
                                  className={`p-2 bg-[#5F4B8B]/30 hover:bg-[#FFA726] rounded-full transition-all duration-200 transform hover:scale-110 backdrop-blur-sm ${isMobile ? 'hidden' : 'flex'}`}
                                >
                                  <Trash2 size={18} className="text-[#F5F5F5] hover:text-[#1E1B38]" />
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
            <div className="bg-[#5F4B8B]/20 rounded-3xl shadow-2xl p-6 border border-white/10 backdrop-blur-md">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-[#F5F5F5] flex items-center">
                  <Truck size={24} className="mr-3 text-[#FFA726]" />
                  Delivery Details
                </h2>
                <Edit3 size={20} className="text-[#FFA726] cursor-pointer hover:text-[#FFB300]" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-[#6F5B9B]/30 rounded-2xl p-4 border border-white/10">
                  <div className="flex items-start mb-3">
                    <MapPin className="text-[#FFA726] mr-3 mt-1" size={22} />
                    <div>
                      <h3 className="font-semibold text-[#F5F5F5] mb-1">Delivery Address</h3>
                      <p className="text-[#D1D1D1] text-sm">123 Pizza Street, Foodville</p>
                      <p className="text-[#D1D1D1] text-sm">CA 12345, United States</p>
                    </div>
                  </div>
                  <button className="text-[#FFA726] text-sm hover:text-[#FFB300] transition-colors font-medium">
                    Change address →
                  </button>
                </div>
                
                <div className="bg-[#6F5B9B]/30 rounded-2xl p-4 border border-white/10">
                  <div className="flex items-start mb-3">
                    <Clock className="text-[#FFA726] mr-3 mt-1" size={22} />
                    <div>
                      <h3 className="font-semibold text-[#F5F5F5] mb-1">Delivery Time</h3>
                      <p className="text-[#D1D1D1] text-sm">ASAP - 30-45 minutes</p>
                      <div className="flex items-center mt-1">
                        <div className="w-2 h-2 bg-[#FFB300] rounded-full mr-2"></div>
                        <span className="text-[#FFB300] text-xs font-medium">On time</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-[#FFA726] text-sm hover:text-[#FFB300] transition-colors font-medium">
                    Schedule time →
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-5 bg-[#6F5B9B]/30 rounded-2xl p-4 border border-white/10">
                <h3 className="font-semibold text-[#F5F5F5] mb-3">Contact Information</h3>
                <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-3 md:space-y-0">
                  <div className="flex items-center">
                    <Phone size={18} className="text-[#FFA726] mr-2" />
                    <span className="text-[#D1D1D1]">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <MessageCircle size={18} className="text-[#FFA726] mr-2" />
                    <span className="text-[#D1D1D1]">SMS updates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-6">
            {/* Order Summary Card */}
            <div className="bg-[#5F4B8B]/20 rounded-3xl shadow-2xl p-6 border border-white/10 backdrop-blur-md lg:sticky lg:top-6">
              <h2 className="text-xl font-semibold mb-6 text-[#F5F5F5] flex items-center">
                <CreditCard size={24} className="mr-3 text-[#FFA726]" />
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#D1D1D1]">Subtotal ({cartItems.length} items)</span>
                  <span className="text-[#F5F5F5] font-medium">${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#D1D1D1]">Delivery Fee</span>
                  <span className="text-[#F5F5F5] font-medium">${deliveryFee.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#D1D1D1]">Tax</span>
                  <span className="text-[#F5F5F5] font-medium">${tax.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-[#FFB300] font-medium">Discount</span>
                  <span className="text-[#FFB300] font-medium">-${discount.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="border-t-2 border-[#FFA726]/50 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-[#F5F5F5] font-bold text-lg">Total</span>
                  <span className="text-[#FFB300] font-bold text-xl">${total.toFixed(2)}</span>
                </div>
                <p className="text-[#D1D1D1] text-sm mt-1">Including all taxes and fees</p>
              </div>

              {/* Payment Method */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 text-[#F5F5F5]">Payment Method</h3>
                <div className="bg-[#6F5B9B]/30 rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <CreditCard className="text-[#FFA726] mr-3" size={22} />
                      <div>
                        <p className="text-[#F5F5F5] font-medium">Credit Card</p>
                        <p className="text-[#D1D1D1] text-sm">•••• 1234</p>
                      </div>
                    </div>
                    <button className="text-[#FFA726] hover:text-[#FFB300] transition-colors">
                      <Edit3 size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
             <div className="mb-6 w-full">
  <h3 className="font-semibold mb-3 text-[#F5F5F5]">Promo Code</h3>
  <div className="flex flex-col sm:flex-row w-full gap-2 sm:gap-0">
    <input
      type="text"
      placeholder="Enter promo code"
      className="outline-none w-full p-4 bg-[#5F4B8B]/30 border border-white/10 text-[#F5F5F5] 
                 rounded-2xl sm:rounded-l-2xl sm:rounded-r-none
                 focus:ring-2 focus:ring-[#FFA726] focus:border-transparent 
                 placeholder-[#D1D1D1] backdrop-blur-sm"
    />
    <button
      className="w-full sm:w-auto bg-[#FFA726]/20 hover:bg-[#FFA726]/30 
                 text-[#FFA726] px-6 py-3 rounded-2xl sm:rounded-r-2xl sm:rounded-l-none
                 font-semibold transition-all duration-300 transform hover:scale-105 
                 backdrop-blur-sm border border-[#FFA726]/30"
    >
      Apply
    </button>
  </div>
</div>


              {/* Checkout Button */}
              <button className="w-full bg-gradient-to-r from-[#FFA726] to-[#FFB300] hover:from-[#FFB300] hover:to-[#FFC107] text-[#1E1B38] py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-[#FFA726]/40 transition-all duration-300 transform hover:scale-105 mb-4 flex items-center justify-center">
                Place Order • ${total.toFixed(2)}
                <ChevronRight size={22} className="ml-2" />
              </button>

              {/* Trust Badges */}
              <div className="text-center space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-center justify-center text-sm text-[#D1D1D1]">
                  <Shield size={18} className="text-[#FFA726] mr-2" />
                  <span>100% Secure Payment</span>
                </div>
                <div className="flex items-center justify-center text-sm text-[#D1D1D1]">
                  <Clock size={18} className="text-[#FFA726] mr-2" />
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

export default CartPage;