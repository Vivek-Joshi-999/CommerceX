
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Check,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";

import { addToGuestCart } from "../../services/guestCartService";
import { addToCart } from "../../services/cartService";
import { formatPrice } from "../../utils/formatPrice";

function ProductCard({ product }) {
  const [isAdded, setIsAdded] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (token) {
        await addToCart(product._id, 1);
      } else {
        addToGuestCart(product, 1);
      }

      setIsAdded(true);

      setTimeout(() => {
        setIsAdded(false);
      }, 1500);
    } catch (error) {
      console.error("Failed to add product to cart:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9E3D8] bg-[#F6F3ED] shadow-sm transition-shadow duration-200 hover:shadow-md"
    >
      {/* PRODUCT IMAGE */}
      <Link
        to={`/product/${product._id}`}
        className="block shrink-0"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-white">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* PRODUCT INFORMATION */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">

        <Link to={`/product/${product._id}`}>
          {/* CATEGORY */}
          <p className="h-4 truncate text-xs font-medium text-[#C66A43]">
            {product.category}
          </p>

          {/* PRODUCT NAME */}
          <h3 className="mt-1 line-clamp-2 min-h-[40px] text-sm font-semibold leading-5 text-[#25241F] transition-colors duration-200 group-hover:text-[#C66A43]">
            {product.name}
          </h3>
        </Link>

        {/* PRICE + CART BUTTON */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">

          <span className="truncate text-sm font-bold text-[#25241F] sm:text-base">
            ₹{formatPrice(product.price)}
          </span>

          <motion.button
            type="button"
            aria-label={isAdded ? "Added to cart" : "Add to cart"}
            onClick={handleAddToCart}
            disabled={loading || isAdded}
            animate={
              isAdded
                ? { scale: [1, 1.15, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 0.3 }}
            className={`flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-white transition-all duration-200 ${
              isAdded
                ? "bg-green-500"
                : "bg-[#C66A43] hover:bg-[#A95232]"
            } disabled:cursor-not-allowed disabled:opacity-70`}
          >
            {loading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : isAdded ? (
              <>
                <Check size={16} strokeWidth={2.5} />
                <span className="text-xs font-semibold">
                  Added
                </span>
              </>
            ) : (
              <ShoppingCart size={17} />
            )}
          </motion.button>

        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;
