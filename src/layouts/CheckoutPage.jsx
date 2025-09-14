import { useEffect, useState } from "react";
import {
  CreditCard,
  Lock,
  MapPin,
  User,
  Mail,
  Phone,
  Calendar,
  ChevronDown,
  Trash2,
  Plus,
  Minus,
  Shield,
  Truck,
  ArrowLeft,
  ShoppingBag,
  Star,
} from "lucide-react";

const CheckoutPage = () => {
  const [activeTab, setActiveTab] = useState("delivery");
  const [saveInfo, setSaveInfo] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [nameOnCard, setNameOnCard] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const cartItems = [
    {
      id: 1,
      name: "Margherita Pizza",
      price: 14.99,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300&h=200&fit=crop",
      rating: 4.8,
      customizations: ["Extra Cheese", "No Onions"],
    },
    {
      id: 2,
      name: "Garlic Bread",
      price: 4.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=300&h=200&fit=crop",
      rating: 4.5,
      customizations: ["Extra Garlic"],
    },
    {
      id: 3,
      name: "Caesar Salad",
      price: 8.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=200&fit=crop",
      rating: 4.7,
      customizations: [],
    },
  ];

  useEffect(() => {
    const savedName = localStorage.getItem("name") || "";
    const savedEmail = localStorage.getItem("email") || "";
    setName(savedName);
    setEmail(savedEmail);
  }, []);

  const handleSubmit =async (e) => {

  }

  const deliveryFee = 2.99;
  const taxRate = 0.08;
  const discount = 3.0;

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const tax = subtotal * taxRate;
  const total = subtotal + deliveryFee + tax - discount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-4 mb-6 md:mb-8 border border-white/15">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button className="mr-3 p-2 hover:bg-white/10 rounded-lg transition-colors">
                <ArrowLeft size={20} className="text-white" />
              </button>
              <h1 className="text-xl font-bold text-white">Checkout</h1>
            </div>
            <div className="flex items-center">
              <Lock size={18} className="text-emerald-300 mr-2" />
              <span className="text-sm text-white/90 hidden xs:inline">
                Secure Checkout
              </span>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Left Column - Checkout Forms */}
          <div className="lg:w-2/3">
            {/* Tabs */}
            <div className="flex border-b border-white/20 mb-6 overflow-x-auto scrollbar-hide">
              <button
                className={`px-4 py-3 font-medium text-sm flex items-center whitespace-nowrap ${
                  activeTab === "delivery"
                    ? "text-emerald-300 border-b-2 border-emerald-300"
                    : "text-white/70 hover:text-white"
                }`}
                onClick={() => setActiveTab("delivery")}
              >
                <Truck size={18} className="mr-2" />
                Delivery
              </button>
              <button
                className={`px-4 py-3 font-medium text-sm flex items-center whitespace-nowrap ${
                  activeTab === "payment"
                    ? "text-emerald-300 border-b-2 border-emerald-300"
                    : "text-white/70 hover:text-white"
                }`}
                onClick={() => setActiveTab("payment")}
              >
                <CreditCard size={18} className="mr-2" />
                Payment
              </button>
            </div>

            {/* Delivery Form */}
            {activeTab === "delivery" && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-5 md:p-6 mb-6 border border-white/15">
                <h2 className="text-lg font-semibold text-white mb-6">
                  Delivery Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {/* First Column: First Name */}
                  <div>
                    <label className="block text-sm font-medium text-white/90 mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-3 top-3 text-white/70"
                      />
                      <input
                        type="text"
                        value={name}
                        className="pl-10 w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                        placeholder="John"
                      />
                    </div>
                  </div>

                  {/* Second Column: Email */}
                  <div>
                    <label className="block text-sm font-medium text-white/90 mb-1">
                      Email
                    </label>
                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-3 top-3 text-white/70"
                      />
                      <input
                        type="email"
                        value={email}
                        className="pl-10 w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                        placeholder="john.doe@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-white/90 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-3 top-3 text-white/70"
                    />
                    <input
                      type="tel"
                      className="pl-10 w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-white/90 mb-1">
                    Delivery Address
                  </label>
                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-3 top-3 text-white/70"
                    />
                    <input
                      type="text"
                      className="pl-10 w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                      placeholder="123 Main St"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="sm:col-span-1">
                    <label className="block text-sm font-medium text-white/90 mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                      placeholder="New York"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label className="block text-sm font-medium text-white/90 mb-1">
                      State
                    </label>
                    <div className="relative">
                      <select className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white appearance-none">
                        <option>New York</option>
                        <option>California</option>
                        <option>Texas</option>
                      </select>
                      <ChevronDown
                        size={18}
                        className="absolute right-3 top-3 text-white/70 pointer-events-none"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-1">
                    <label className="block text-sm font-medium text-white/90 mb-1">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                      placeholder="10001"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-white/90 mb-1">
                    Delivery Instructions (Optional)
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                    placeholder="Add any special delivery instructions here..."
                  ></textarea>
                </div>

                <div className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    id="save-info"
                    checked={saveInfo}
                    onChange={() => setSaveInfo(!saveInfo)}
                    className="h-4 w-4 text-emerald-300 focus:ring-emerald-300 border-white/30 rounded bg-white/5"
                  />
                  <label
                    htmlFor="save-info"
                    className="ml-2 block text-sm text-white/90"
                  >
                    Save this information for next time
                  </label>
                </div>
              </div>
            )}

            {/* Payment Form */}
            {activeTab === "payment" && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-5 md:p-6 mb-6 border border-white/15">
                <h2 className="text-lg font-semibold text-white mb-6">
                  Payment Method
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div
                    className={`border rounded-xl p-4 cursor-pointer transition-all ${
                      paymentMethod === "card"
                        ? "border-emerald-300 bg-emerald-300/10"
                        : "border-white/15 hover:border-white/30"
                    }`}
                    onClick={() => setPaymentMethod("card")}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                        className="h-4 w-4 text-emerald-300 focus:ring-emerald-300"
                      />
                      <CreditCard size={18} className="ml-2 text-white" />
                      <span className="ml-2 text-sm font-medium text-white">
                        Credit Card
                      </span>
                    </div>
                  </div>

                  <div
                    className={`border rounded-xl p-4 cursor-pointer transition-all ${
                      paymentMethod === "paypal"
                        ? "border-emerald-300 bg-emerald-300/10"
                        : "border-white/15 hover:border-white/30"
                    }`}
                    onClick={() => setPaymentMethod("paypal")}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        checked={paymentMethod === "paypal"}
                        onChange={() => setPaymentMethod("paypal")}
                        className="h-4 w-4 text-emerald-300 focus:ring-emerald-300"
                      />
                      <span className="ml-2 text-sm font-medium text-white">
                        PayPal
                      </span>
                    </div>
                  </div>
                </div>

                {paymentMethod === "card" && (
                  <>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-white/90 mb-1">
                        Card Number
                      </label>
                      <div className="relative">
                        <CreditCard
                          size={18}
                          className="absolute left-3 top-3 text-white/70"
                        />
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="pl-10 w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-white/90 mb-1">
                          Expiry Date
                        </label>
                        <div className="relative">
                          <Calendar
                            size={18}
                            className="absolute left-3 top-3 text-white/70"
                          />
                          <input
                            type="text"
                            value={expiryDate}
                            onChange={(e) => setExpiryDate(e.target.value)}
                            className="pl-10 w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                            placeholder="MM/YY"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white/90 mb-1">
                          CVV
                        </label>
                        <input
                          type="text"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                          placeholder="123"
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-white/90 mb-1">
                        Name on Card
                      </label>
                      <input
                        type="text"
                        value={nameOnCard}
                        onChange={(e) => setNameOnCard(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 text-white placeholder-white/50"
                        placeholder="John Doe"
                      />
                    </div>
                  </>
                )}

                {paymentMethod === "paypal" && (
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-6">
                    <p className="text-sm text-amber-200">
                      You will be redirected to PayPal to complete your payment.
                    </p>
                  </div>
                )}

                <div className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    id="terms"
                    className="h-4 w-4 text-emerald-300 focus:ring-emerald-300 border-white/30 rounded bg-white/5"
                  />
                  <label
                    htmlFor="terms"
                    className="ml-2 block text-sm text-white/90"
                  >
                    I agree to the{" "}
                    <a
                      href="#"
                      className="text-emerald-300 hover:text-emerald-200"
                    >
                      Terms and Conditions
                    </a>
                  </label>
                </div>
              </div>
            )}

            {/* Cart Items (Mobile) */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-5 md:p-6 lg:hidden border border-white/15 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white flex items-center">
                  <ShoppingBag size={24} className="mr-3 text-emerald-300" />
                  Order Items
                </h2>
                <span className="text-emerald-300 font-semibold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="space-y-5">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="relative overflow-hidden rounded-2xl"
                  >
                    {/* Cart Item */}
                    <div className="bg-purple-900/50 rounded-2xl p-4 border border-white/15 hover:border-emerald-300/40 transition-all duration-300">
                      <div className="flex items-start space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-xl border-2 border-emerald-300/60 shadow-lg"
                        />

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-2">
                            <div className="truncate mr-2">
                              <h3 className="font-semibold text-white text-lg truncate">
                                {item.name}
                              </h3>
                            </div>
                            <div className="flex items-center bg-purple-800/70 px-3 py-1 rounded-full backdrop-blur-sm flex-shrink-0">
                              <Star
                                size={14}
                                className="text-amber-300 fill-current mr-1"
                              />
                              <span className="text-amber-300 text-sm font-medium">
                                {item.rating}
                              </span>
                            </div>
                          </div>

                          {item.customizations &&
                            item.customizations.length > 0 && (
                              <div className="mb-3 flex flex-wrap gap-2">
                                {item.customizations.map((custom, index) => (
                                  <span
                                    key={index}
                                    className="inline-block bg-purple-800/70 text-amber-300 text-xs px-3 py-1 rounded-full border border-emerald-300/40"
                                  >
                                    {custom}
                                  </span>
                                ))}
                              </div>
                            )}

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3 bg-purple-800/70 rounded-full p-1 backdrop-blur-sm">
                              <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-emerald-300 hover:text-gray-900 transition-all duration-200">
                                <Minus size={16} className="text-white" />
                              </button>
                              <span className="w-8 text-center font-bold text-white">
                                {item.quantity}
                              </span>
                              <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-emerald-300 hover:text-gray-900 transition-all duration-200">
                                <Plus size={16} className="text-white" />
                              </button>
                            </div>

                            <div className="flex items-center space-x-4">
                              <span className="font-bold text-emerald-300 text-lg">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                              <button className="p-2 bg-purple-800/70 hover:bg-emerald-300 rounded-full transition-all duration-200 transform hover:scale-110 backdrop-blur-sm">
                                <Trash2
                                  size={18}
                                  className="text-white hover:text-gray-900"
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

              <div className="mt-6 pt-4 border-t border-white/15">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-white/90">Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/90">Delivery Fee</span>
                    <span className="text-white">
                      ${deliveryFee.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/90">Tax</span>
                    <span className="text-white">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-300">Discount</span>
                    <span className="text-emerald-300">
                      -${discount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/15">
                    <span className="text-lg font-medium text-white">
                      Total
                    </span>
                    <span className="text-lg font-medium text-emerald-300">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col-reverse sm:flex-row justify-between gap-4 mt-6">
              <button className="px-6 py-3 border border-white/30 rounded-lg text-sm font-medium text-white hover:bg-white/10 transition-colors">
                Back to Cart
              </button>
              <button
                className="px-6 py-3 bg-emerald-400 border border-transparent rounded-lg text-sm font-medium text-gray-900 hover:bg-emerald-300 transition-colors"
                onClick={() =>
                  setActiveTab(
                    activeTab === "delivery" ? "payment" : "delivery"
                  )
                }
              >
                {activeTab === "delivery"
                  ? "Continue to Payment"
                  : "Place Order"}
              </button>
            </div>
          </div>

          {/* Right Column - Order Summary (Desktop) */}
          <div className="lg:w-1/3 hidden lg:block">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 sticky top-6 border border-white/15">
              <h2 className="text-lg font-semibold text-white mb-4">
                Order Summary
              </h2>

              <div className="border-b border-white/15 pb-4 mb-4 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-transparent">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-3"
                  >
                    <div className="flex items-center">
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-md border border-white/15"
                        />
                        <div className="absolute -top-1 -right-1 bg-emerald-400 text-gray-900 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                          {item.quantity}
                        </div>
                      </div>
                      <div className="ml-4">
                        <h3 className="text-sm font-medium text-white">
                          {item.name}
                        </h3>
                        <p className="text-sm text-white/70">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-white">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-white/90">Subtotal</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/90">Delivery Fee</span>
                  <span className="text-white">${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/90">Tax</span>
                  <span className="text-white">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-300">Discount</span>
                  <span className="text-emerald-300">
                    -${discount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-white/15">
                  <span className="text-base font-medium text-white">
                    Total
                  </span>
                  <span className="text-base font-medium text-emerald-300">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center text-sm text-white/70">
                <Shield size={16} className="mr-2 text-emerald-300" />
                Your order is secured with SSL encryption
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
