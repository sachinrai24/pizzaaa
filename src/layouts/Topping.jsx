import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, X } from "lucide-react";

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
      name: "Olives",
      price: 1.5,
      image:
        "https://images.unsplash.com/photo-1601924928353-9fbc1cf0e6ca?w=100&h=100&fit=crop&crop=center",
    },
    {
      id: 3,
      name: "Mushrooms",
      price: 1.8,
      image:
        "https://images.unsplash.com/photo-1585238342024-78a7cfad4a6b?w=100&h=100&fit=crop&crop=center",
    },
    {
      id: 4,
      name: "Pepperoni",
      price: 2.2,
      image:
        "https://images.unsplash.com/photo-1622819606080-ffde772316d0?w=100&h=100&fit=crop&crop=center",
    },
  ];

  // Toggle add/remove topping
  const toggleTopping = (toppingId) => {
    if (selectedToppings.includes(toppingId)) {
      // remove
      setSelectedToppings(selectedToppings.filter((id) => id !== toppingId));
      const newQuantities = { ...quantities };
      delete newQuantities[toppingId];
      setQuantities(newQuantities);
    } else {
      // add
      setSelectedToppings([...selectedToppings, toppingId]);
      setQuantities({ ...quantities, [toppingId]: 1 });
    }
  };

  // Update quantity or remove if 0
  const updateQuantity = (toppingId, newQuantity) => {
    if (newQuantity < 1) {
      toggleTopping(toppingId); // unselect if 0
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
                  src={topping.image}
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
                      {/* Minus */}
                      <button
                        onClick={() =>
                          updateQuantity(topping.id, quantity - 1)
                        }
                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                      >
                        <Minus size={16} className="text-white" />
                      </button>

                      {/* Quantity */}
                      <span className="text-white font-semibold w-6 text-center">
                        {quantity}
                      </span>

                      {/* Plus */}
                      <button
                        onClick={() =>
                          updateQuantity(topping.id, quantity + 1)
                        }
                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                      >
                        <Plus size={16} className="text-white" />
                      </button>

                      {/* Remove button (X) */}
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
