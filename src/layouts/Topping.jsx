import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Check, PlusIcon } from "lucide-react";
import axios from "axios"; // 👈 import axios

const ToppingsCard = () => {
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantities, setQuantities] = useState({});

  const toppings = [
    {
      id: 1,
      name: "Extra Cheese",
      price: 1.99,
      image:
        "https://images.unsplash.com/photo-1619894991209-42e777c7b1f2?w=100&h=100&fit=crop&crop=center",
    },
    {
      id: 2,
      name: "Pepperoni",
      price: 2.49,
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=100&h=100&fit=crop&crop=center",
    },
  ];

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

  const updateQuantity = (toppingId, newQuantity) => {
    if (newQuantity < 1) return;
    setQuantities({ ...quantities, [toppingId]: newQuantity });
  };
  return (
    <div className="bg-gradient-to-br from-[#1E1B38] to-[#2D2A4A] min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Customize Your Pizza
          </h1>
          <p className="text-gray-300">Select your favorite toppings</p>
        </div>

        {/* Toppings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {toppings.map((topping) => {
            const isSelected = selectedToppings.includes(topping.id);
            const quantity = quantities[topping.id] || 1;

            return (
              <div
                key={topping.id}
                className={`bg-[#5F4B8B]/20 rounded-2xl p-4 border-2 transition-all duration-300 transform hover:scale-105 ${
                  isSelected
                    ? "border-orange-500 shadow-lg shadow-orange-500/20"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <div className="mb-3 relative">
                  <div className="flex items-center gap-4">
                    <img
                      src={topping.image}
                      alt={topping.name}
                      className="w-16 h-16 object-cover rounded-xl border-2 border-white/10"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-white text-lg">
                        {topping.name}
                      </h3>
                      <span className="text-orange-400 font-bold">
                        ${topping.price}
                      </span>
                    </div>

                    {isSelected && (
                      <div className="flex items-center space-x-2 bg-white/10 rounded-full p-1 mt-8">
                        <button
                          onClick={() => updateQuantity(topping.id, quantity - 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                        >
                          <Minus size={14} className="text-white" />
                        </button>
                        <span className="font-semibold text-white text-sm w-6 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(topping.id, quantity + 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                        >
                          <Plus size={14} className="text-white" />
                        </button>
                      </div>
                    )}

                    <button
                      onClick={() => toggleTopping(topping.id)}
                      className={`absolute -right-1 -top-1 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-orange-500"
                          : "bg-white/10 hover:bg-white/20"
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isSelected ? (
                          <motion.div
                            key="check"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Check size={16} className="text-white" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="plus"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <PlusIcon size={16} className="text-white" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ToppingsCard;
