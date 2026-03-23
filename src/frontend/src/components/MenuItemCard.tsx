import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { MenuItem } from "../backend.d";
import { useCart } from "../contexts/CartContext";

type Props = {
  item: MenuItem & { emoji: string; image?: string };
  index: number;
};

export function MenuItemCard({ item, index }: Props) {
  const { addItem, updateQty, cartItems } = useCart();
  const cartItem = cartItems.find((ci) => ci.id === item.id);
  const qty = cartItem?.quantity ?? 0;
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    setIsAdding(true);
    addItem(item);
    setTimeout(() => setIsAdding(false), 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="menu-card-premium rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.97)",
        border: "1px solid rgba(243,106,31,0.1)",
      }}
      data-ocid={`menu.item.${index + 1}`}
    >
      {/* Image area */}
      <div
        className="relative h-44 flex items-center justify-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #fff7f0 0%, #fff3e0 50%, #ffecd0 100%)",
        }}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <motion.span
            animate={
              isAdding ? { scale: [1, 1.3, 1.1], rotate: [0, -10, 10, 0] } : {}
            }
            transition={{ duration: 0.5 }}
            className="text-7xl select-none"
            style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))" }}
          >
            {item.emoji}
          </motion.span>
        )}

        {/* Veg/Non-veg badge */}
        <div className="absolute top-3 left-3">
          <div
            className="flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-bold"
            style={{
              background: item.isVeg
                ? "rgba(34,197,94,0.15)"
                : "rgba(239,68,68,0.15)",
              border: `1px solid ${item.isVeg ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"}`,
              color: item.isVeg ? "#16a34a" : "#dc2626",
            }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: item.isVeg ? "#22c55e" : "#ef4444",
                boxShadow: item.isVeg
                  ? "0 0 4px rgba(34,197,94,0.8)"
                  : "0 0 4px rgba(239,68,68,0.8)",
              }}
            />
            {item.isVeg ? "Veg" : "Non-Veg"}
          </div>
        </div>

        {/* Category badge */}
        <div className="absolute top-3 right-3">
          <span
            className="text-xs px-2.5 py-1 rounded-full font-semibold"
            style={{
              background: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(8px)",
              color: "#6b4226",
              border: "1px solid rgba(243,106,31,0.2)",
            }}
          >
            {item.category}
          </span>
        </div>

        {/* Add flash overlay */}
        <AnimatePresence>
          {isAdding && (
            <motion.div
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 rounded-t-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(249,115,22,0.4) 0%, transparent 70%)",
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-base leading-snug mb-1 line-clamp-1">
          {item.name}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">
          {item.description}
        </p>

        <div className="flex items-center justify-between">
          <span
            className="text-xl font-extrabold"
            style={{
              background: "linear-gradient(135deg, #f97316, #dc2626)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ₹{item.price.toString()}
          </span>

          {qty === 0 ? (
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAdd}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm text-white shimmer-btn"
              style={{
                background: "linear-gradient(135deg, #f97316, #ef4444)",
                boxShadow:
                  "0 0 12px rgba(249,115,22,0.35), 0 4px 12px rgba(0,0,0,0.12)",
              }}
              data-ocid={`menu.primary_button.${index + 1}`}
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </motion.button>
          ) : (
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => updateQty(item.id, qty - 1)}
                className="w-8 h-8 rounded-xl flex items-center justify-center font-bold"
                style={{
                  background: "rgba(249,115,22,0.12)",
                  border: "1px solid rgba(249,115,22,0.25)",
                  color: "#f97316",
                }}
                data-ocid={`menu.secondary_button.${index + 1}`}
              >
                <Minus className="w-3.5 h-3.5" />
              </motion.button>
              <motion.span
                key={qty}
                initial={{ scale: 1.3, color: "#f97316" }}
                animate={{ scale: 1, color: "#111" }}
                className="font-extrabold text-base w-6 text-center"
              >
                {qty}
              </motion.span>
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => addItem(item)}
                className="w-8 h-8 rounded-xl text-white flex items-center justify-center font-bold"
                style={{
                  background: "linear-gradient(135deg, #f97316, #ef4444)",
                  boxShadow: "0 0 8px rgba(249,115,22,0.4)",
                }}
                data-ocid={`menu.primary_button.${index + 1}`}
              >
                <Plus className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
