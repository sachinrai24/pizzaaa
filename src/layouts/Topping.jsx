import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, X } from "lucide-react";
import axios from "axios";

const ToppingsCard = () => {
  const [toppings, setToppings] = useState([]); // API data
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantities, setQuantities] = useState({});

  // Fetch toppings from API
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/toppings")
      .then((res) => {
        // console.log("API Response:", res.data)/\;

        // Check if response has "data"
        if (Array.isArray(res.data)) {
          setToppings(res.data);
        } else if (Array.isArray(res.data.data)) {
          setToppings(res.data.data); // Laravel style: { data: [...] }
        } else {
          console.error("Unexpected API response format:", res.data);
        }
      })
      .catch((err) => {
        console.error("Error fetching toppings:", err);
      });
  }, []);

  // Toggle add/remove topping
  const toggleTopping = (toppingId) => {
    if (selectedToppings.includes(toppingId)) {
      setSelectedToppings(selectedToppings.filter((id) => id !== toppingId));
      const newQuantities = { ...quantities };
      delete newQuantities[toppingId];
      setQuantities(newQuantities);
    } else {
      setSelectedToppings([...selectedToppings, toppingId]);
      setQuantities({ ...quantities, [toppingId]: 1 });
    }
  };

  // Update quantity
  const updateQuantity = (toppingId, newQuantity) => {
    if (newQuantity < 1) {
      toggleTopping(toppingId);
      return;
    }
    setQuantities({ ...quantities, [toppingId]: newQuantity });
  };

  return (
    <div className="w-full mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6 text-left">
        Choose Toppings
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {toppings.map((topping) => {
          const isSelected = selectedToppings.includes(topping.id);
          const quantity = quantities[topping.id] || 1;

          return (
            <div
              key={topping.id}
              className={`flex items-center justify-between bg-[#5F4B8B]/20 rounded-xl p-3 border transition-all duration-300 ${
                isSelected
                  ? "border-orange-500 shadow-md shadow-orange-500/20"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              {/* Left: image + name + price */}
              <div className="flex items-center gap-4">
                <img
                  src={topping.image ? `http://localhost:8000/storage/${topping.image}` : "fallback.png"}
                  alt={topping.name}
                  className="w-14 h-14 object-cover rounded-lg border border-white/10"
                />
                <div>
                  <h3 className="font-semibold text-white">{topping.name}</h3>
                  <span className="text-orange-400 font-bold text-sm">
                    ${topping.price}
                  </span>
                </div>
              </div>

              {/* Right: controls */}
              <div>
                <AnimatePresence mode="wait" initial={false}>
                  {isSelected ? (
                    <motion.div
                      key="quantity"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2 bg-white/10 rounded-full px-2 py-1"
                    >
                      <button
                        onClick={() => updateQuantity(topping.id, quantity - 1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                      >
                        <Minus size={16} className="text-white" />
                      </button>

                      <span className="text-white font-semibold w-6 text-center">
                        {quantity}
                      </span>

                      <button
                        onClick={() => updateQuantity(topping.id, quantity + 1)}
                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                      >
                        <Plus size={16} className="text-white" />
                      </button>

                      <button
                        onClick={() => toggleTopping(topping.id)}
                        className="ml-2 w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-500/70 transition"
                      >
                        <X size={14} className="text-red-400" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="add"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={() => toggleTopping(topping.id)}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-orange-500 flex items-center justify-center transition"
                    >
                      <Plus size={18} className="text-white" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ToppingsCard;