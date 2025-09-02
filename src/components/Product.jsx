import { useState } from "react";
import { Plus, Star, Heart, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const products = [
  {
    id: 1,
    name: "Pepperoni Pizza",
    image:
      "https://b.zmtcdn.com/data/pictures/chains/7/2700047/6e96bfb00b9dd20195385f866d3e0e10_featured_v2.jpg",
    rating: 4.7,
    reviews: 450,
    price: 50.99,
  },
  {
    id: 2,
    name: "Veggie Supreme",
    image:
      "https://thumbs.dreamstime.com/b/pizza-slices-flying-black-background-delicious-peperoni-pieces-melting-cheese-ingredients-generated-ai-330564445.jpg",
    rating: 4.5,
    reviews: 320,
    price: 42.5,
  },
  {
    id: 3,
    name: "Margherita",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/023/631/130/small_2x/pizza-with-salami-and-mozzarella-on-a-black-background-ai-generative-image-free-photo.jpg",
    rating: 4.8,
    reviews: 500,
    price: 39.99,
  },
];

const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(!added);

    if (!added) {
      toast.success(`${product.name} added to cart! 🛒`, {
        style: {
          borderRadius: "14px",
          background: "rgba(30, 27, 56, 0.85)",
          color: "#F5F5F5",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 167, 38, 0.4)",
          fontWeight: "600",
        },
        iconTheme: {
          primary: "#FFA726",
          secondary: "#1E1B38",
        },
      });
    } else {
      toast.error(`${product.name} removed from cart`, {
        style: {
          borderRadius: "14px",
          background: "rgba(30, 27, 56, 0.50)",
          color: "#F5F5F5",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(239, 83, 80, 0.8)",
          fontWeight: "600",
        },
        iconTheme: {
          primary: "#EF5350",
          secondary: "#1E1B38",
        },
      });
    }
  };

  return (
    <div
      className="w-full bg-[#FAFAFA] rounded-2xl p-1 
      border border-gray-200 
      transition-all duration-300 
      relative group"
    >
      {/* Like Button with animation */}
      <motion.button
        onClick={() => setLiked(!liked)}
        whileTap={{ scale: 0.8 }}
        className="absolute top-3 right-3 p-2 rounded-full bg-white shadow-md z-10"
      >
        <AnimatePresence mode="wait" initial={false}>
          {liked ? (
            <motion.div
              key="liked"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-center"
            >
              <Heart className="h-5 w-5 fill-red-500 text-red-500" />
            </motion.div>
          ) : (
            <motion.div
              key="unliked"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Heart className="h-5 w-5 text-gray-400" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Image (clean without border, just rounded corners) */}
      <div className="h-40 w-full overflow-hidden rounded-xl">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="mt-3 px-1">
        {/* Title */}
        <h1 className="text-lg font-semibold text-[#1A1A1A] hover:underline">
          {product.name}
        </h1>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1">
          <Star className="h-4 w-4 fill-[#FFB300] text-[#FFB300]" />
          <strong className="text-sm text-[#1A1A1A]">{product.rating}</strong>
          <p className="text-xs text-gray-500 ml-1">
            ({product.reviews} reviews)
          </p>
        </div>

        {/* Price + Add button */}
        <div className="mt-3 flex items-center justify-between">
          <span
            className="px-3 py-1 rounded-full 
            bg-gradient-to-r from-[#FF9800] to-[#FF5722] 
            text-white text-sm font-bold shadow-md"
          >
            ${product.price}
          </span>

          <button
            onClick={handleAdd}
            className="p-2 bg-gradient-to-r from-[#FFA726] to-[#FFB300] 
              rounded-full text-white font-bold shadow-md 
              hover:scale-110 transition-all relative"
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span
                  key="check"
                  initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-center"
                >
                  <Check size={18} />
                </motion.span>
              ) : (
                <motion.span
                  key="plus"
                  initial={{ opacity: 0, scale: 0.5, rotate: 90 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotate: -90 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-center"
                >
                  <Plus size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductList = ({heading , products=[]}) => {
  return (
    <section className="mb-5">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="text-left mb-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#f5f5f5]">
       {heading ? heading : "Our Popular Pizzas"}


        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-6">
        {products.map((item, idx) => (
          <ProductCard key={idx} product={item} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
