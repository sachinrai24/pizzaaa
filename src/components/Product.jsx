// components/ProductList.js
import { useEffect, useState } from "react";
import { Plus, Star, Heart, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router";

const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();

  const handleAdd = async () => {
    setAdded(!added);

    try {
      if (!added) {
        // ✅ Add to cart API
        const response = await axios.post(
          "http://localhost:8000/api/cart/createdata",
          {
            user_id: localStorage.getItem("user_id"),
            product_id: product.id,
            quantity: 1,
          },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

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
        // ❌ Remove from cart API
        const response = await axios.delete(
          `http://localhost:8000/api/cart/${product.id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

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
    } catch (error) {
      console.error("Cart API error:", error.response?.data || error.message);
      toast.error("Something went wrong with cart!");
    }
  };

  const goToDetails = () => {
  navigate(`/Product/details/${product.id}`, { 
    state: { 
      productId: product.id, 
      cate_id: product.cate_id   // ✅ category id add
    } 
  });
};

  return (
    <div
      className="w-full bg-[#FAFAFA] rounded-2xl p-1 
      border border-gray-200 
      transition-all duration-300 
      relative group hover:shadow-lg"
    >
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

      <div className="h-40 w-full overflow-hidden rounded-xl"   onClick={goToDetails}>
        <img
          src={
            product.image
              ? `http://localhost:8000/storage/${product.image}`
              : "/placeholder-product.png"
          }
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.target.src = "/placeholder-product.png";
          }}
        />
      </div>

      <div className="mt-3 px-1">
        <h1 className="text-lg font-semibold text-[#1A1A1A] hover:underline line-clamp-1">
          {product.name}
        </h1>

        <div className="flex items-center gap-1 mt-1">
          <Star className="h-4 w-4 fill-[#FFB300] text-[#FFB300]" />
          <strong className="text-sm text-[#1A1A1A]">
            {product.rating || 4.5}
          </strong>
          <p className="text-xs text-gray-500 ml-1">
            ({product.reviews || 0} reviews)
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span
            className="px-3 py-1 rounded-full 
            bg-gradient-to-r from-[#FF9800] to-[#FF5722] 
            text-white text-sm font-bold shadow-md"
          >
            ${product.base_price}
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

const ProductList = ({ heading, mode = "home" }) => {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("categories");
  const categoryName = searchParams.get("name");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancel = false;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        let response;

        if (mode === "filter") {
          let url = "http://localhost:8000/api/category/product/filter";
          const query = new URLSearchParams();

          if (categoryId) query.set("category_id", categoryId);
          if (searchParams.get("min_price"))
            query.set("min_price", searchParams.get("min_price"));
          if (searchParams.get("max_price"))
            query.set("max_price", searchParams.get("max_price"));
          if (searchParams.get("rating"))
            query.set("rating", searchParams.get("rating"));
          if (searchParams.get("sort"))
            query.set("sort", searchParams.get("sort"));
          if (searchParams.get("search"))
            query.set("search", searchParams.get("search"));

          response = await axios.get(`${url}?${query.toString()}`);
        } else {
          response = await axios.get("http://localhost:8000/api/Product");
        }

        if (!cancel) {
          setProducts(response.data.data || response.data || []);
          setLoading(false);
        }
      } catch (error) {
        if (!cancel) {
          console.error("Error fetching products:", error);
          setError("Failed to load products");
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      cancel = true;
    };
  }, [mode, categoryId, searchParams.toString()]);

  if (loading) {
    return (
      <section className="mb-5">
        <div className="text-left mb-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f5f5f5]">
            {categoryName
              ? `Products in: ${decodeURIComponent(categoryName)}`
              : heading || "Our Products"}
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-6">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="bg-white/10 rounded-lg p-4 animate-pulse">
              <div className="h-40 bg-gray-400/20 rounded mb-4"></div>
              <div className="h-4 bg-gray-400/20 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-400/20 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mb-5">
        <div className="text-left mb-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f5f5f5]">
            {categoryName
              ? `Products in: ${decodeURIComponent(categoryName)}`
              : heading || "Our Products"}
          </h2>
        </div>
        <div className="text-center py-12 text-red-300">
          <p>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-5">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="text-left mb-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#f5f5f5]">
          {categoryName
            ? `Products in: ${decodeURIComponent(categoryName)}`
            : heading || "Our Products"}
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-6">
        {products.map((item, idx) => (
          <ProductCard key={idx} product={item} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">
            {categoryName
              ? `No products found in category: ${decodeURIComponent(
                  categoryName
                )}`
              : "No products available"}
          </p>
        </div>
      )}
    </section>
  );
};

export default ProductList;
