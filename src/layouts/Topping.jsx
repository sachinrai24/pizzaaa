import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, X } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

const ToppingsCard = ({ productId, onToppingsUpdate }) => {
  const [toppings, setToppings] = useState([]);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [loading, setLoading] = useState(true);
  const [savetopping, setSavetopping] = useState(false);
  const [error, setError] = useState(null);

  // Fetch toppings & already saved toppings for this product
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // 1. Get all toppings
        const res = await axios.get("http://localhost:8000/api/toppings");
        let toppingsData = [];
        if (Array.isArray(res.data)) {
          toppingsData = res.data;
        } else if (Array.isArray(res.data.data)) {
          toppingsData = res.data.data;
        }
        setToppings(toppingsData);

        // 2. If productId is provided, get already saved toppings for product
        if (productId) {
          const savedRes = await axios.get(
            `http://localhost:8000/api/pizzaAddon/product/${productId}`
          );

          if (Array.isArray(savedRes.data)) {
            const saved = savedRes.data;

            // Extract topping ids and quantities
            const selected = saved.map((item) => item.topping_id);
            const qty = {};
            saved.forEach((item) => {
              qty[item.topping_id] = item.quantity || 1;
            });

            setSelectedToppings(selected);
            setQuantities(qty);

            // Notify parent initially
            if (onToppingsUpdate) {
              onToppingsUpdate(
                selected.map((id) => ({
                  topping_id: id,
                  quantity: qty[id] || 1,
                }))
              );
            }
          }
        }

        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load toppings");
        setLoading(false);
      }
    };

    fetchData();
  }, [productId]);

  // Toggle add/remove topping
  const toggleTopping = (toppingId) => {
    let newSelectedToppings;

    if (selectedToppings.includes(toppingId)) {
      newSelectedToppings = selectedToppings.filter((id) => id !== toppingId);
      const newQuantities = { ...quantities };
      delete newQuantities[toppingId];
      setQuantities(newQuantities);
    } else {
      newSelectedToppings = [...selectedToppings, toppingId];
      setQuantities({ ...quantities, [toppingId]: 1 });
    }

    setSelectedToppings(newSelectedToppings);

    if (onToppingsUpdate) {
      const toppingsData = newSelectedToppings.map((id) => ({
        topping_id: id,
        quantity: quantities[id] || 1,
      }));
      onToppingsUpdate(toppingsData);
    }
  };

  // Update quantity
  const updateQuantity = (toppingId, newQuantity) => {
    if (newQuantity < 1) {
      toggleTopping(toppingId);
      return;
    }

    const newQuantities = { ...quantities, [toppingId]: newQuantity };
    setQuantities(newQuantities);

    if (onToppingsUpdate) {
      const toppingsData = selectedToppings.map((id) => ({
        topping_id: id,
        quantity: newQuantities[id] || 1,
      }));
      onToppingsUpdate(toppingsData);
    }
  };

  // Save selected toppings to DB
  const saveToppings = async () => {
    if (!productId) {
      toast.error("Product ID is required");
      return;
    }

    if (selectedToppings.length === 0) {
      toast.error("Please select at least one topping");
      return;
    }

    const toppingsToSave = selectedToppings.map((toppingId) => ({
      product_id: productId,
      topping_id: toppingId,
      quantity: quantities[toppingId] || 1,
    }));

    try {
      setSavetopping(true);
      
      // Use Promise.all to wait for all API calls to complete
      const savePromises = toppingsToSave.map((topping) =>
        axios.post("http://localhost:8000/api/pizzaAddon/createdata", topping)
      );

      await Promise.all(savePromises);
      
      toast.success("Toppings saved successfully!");
      
    } catch (error) {
      console.error("Error saving toppings:", error);
      
      if (error.response?.status === 409) {
        toast.error("Some toppings are already mapped to this product");
      } else {
        toast.error("Failed to save toppings. Please try again.");
      }
    } finally {
      setSavetopping(false);
    }
  };

  // --- Loading / Error UI ---
  if (loading) {
    return <div className="text-white">Loading toppings...</div>;
  }

  if (error) {
    return <div className="text-red-400">{error}</div>;
  }

  return (
    <div className="w-full mx-auto">
      {/* Add Toaster component to display toast messages */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            style: {
              background: '#10B981',
            },
          },
          error: {
            style: {
              background: '#EF4444',
            },
          },
        }}
      />
      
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
                  src={
                    topping.image
                      ? `http://localhost:8000/storage/${topping.image}`
                      : "/fallback.png"
                  }
                  alt={topping.name}
                  className="w-14 h-14 object-cover rounded-lg border border-white/10"
                  onError={(e) => (e.target.src = "/fallback.png")}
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
                        onClick={() =>
                          updateQuantity(topping.id, quantity - 1)
                        }
                        className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                      >
                        <Minus size={16} className="text-white" />
                      </button>

                      <span className="text-white font-semibold w-6 text-center">
                        {quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(topping.id, quantity + 1)
                        }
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

      {productId && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={saveToppings}
            className="px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded-full font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={selectedToppings.length === 0 || savetopping}
          >
            {savetopping ? "Saving..." : "Save Toppings"}
          </button>
        </div>
      )}
    </div>
  );
};

export default ToppingsCard;