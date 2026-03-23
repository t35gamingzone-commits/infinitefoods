import { Separator } from "@/components/ui/separator";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { PaymentModal } from "./PaymentModal";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onPlaceOrder: () => void;
}

const DELIVERY_FEE = 30n;

export function CartSidebar({
  isOpen,
  onClose,
  onPlaceOrder,
}: CartSidebarProps) {
  const { cartItems, cartTotal, cartCount, updateQty } = useCart();
  const grandTotal = cartTotal + (cartCount > 0 ? DELIVERY_FEE : 0n);
  const [paymentOpen, setPaymentOpen] = useState(false);

  const handlePaymentSuccess = () => {
    setPaymentOpen(false);
    onPlaceOrder();
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-sm z-50 flex flex-col cart-glass"
              data-ocid="cart.panel"
            >
              <div
                className="flex items-center justify-between p-5"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, #f97316, #ef4444)",
                      boxShadow: "0 0 12px rgba(249,115,22,0.4)",
                    }}
                  >
                    <ShoppingBag className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-lg text-white">
                    Your Cart
                  </span>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="bg-orange-500 text-white text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ boxShadow: "0 0 8px rgba(249,115,22,0.6)" }}
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.6)",
                  }}
                  data-ocid="cart.close_button"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cartItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-56 text-center"
                    data-ocid="cart.empty_state"
                  >
                    <motion.span
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        duration: 2,
                      }}
                      className="text-6xl mb-4"
                    >
                      🛒
                    </motion.span>
                    <p className="font-bold text-white/80 text-lg">
                      Cart is empty
                    </p>
                    <p className="text-sm text-white/40 mt-1">
                      Add delicious items to get started!
                    </p>
                  </motion.div>
                ) : (
                  <AnimatePresence initial={false}>
                    {cartItems.map((item, i) => (
                      <motion.div
                        key={item.id.toString()}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, scale: 0.9 }}
                        transition={{ type: "spring", damping: 25 }}
                        className="flex items-center gap-3 rounded-2xl p-3"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.07)",
                        }}
                        data-ocid={`cart.item.${i + 1}`}
                      >
                        <span className="text-2xl shrink-0">{item.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-white/90 truncate">
                            {item.name}
                          </p>
                          <p
                            className="text-sm font-bold"
                            style={{ color: "#f97316" }}
                          >
                            ₹{item.price.toString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.85 }}
                            onClick={() =>
                              updateQty(item.id, item.quantity - 1)
                            }
                            className="w-7 h-7 rounded-lg flex items-center justify-center"
                            style={{
                              background: "rgba(255,255,255,0.08)",
                              border: "1px solid rgba(255,255,255,0.12)",
                              color:
                                item.quantity === 1
                                  ? "#ef4444"
                                  : "rgba(255,255,255,0.7)",
                            }}
                            data-ocid={`cart.secondary_button.${i + 1}`}
                          >
                            {item.quantity === 1 ? (
                              <Trash2 className="w-3 h-3" />
                            ) : (
                              <Minus className="w-3 h-3" />
                            )}
                          </motion.button>
                          <motion.span
                            key={item.quantity}
                            initial={{ scale: 1.3 }}
                            animate={{ scale: 1 }}
                            className="font-extrabold text-white text-sm w-5 text-center"
                          >
                            {item.quantity}
                          </motion.span>
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.85 }}
                            onClick={() =>
                              updateQty(item.id, item.quantity + 1)
                            }
                            className="w-7 h-7 rounded-lg text-white flex items-center justify-center"
                            style={{
                              background:
                                "linear-gradient(135deg, #f97316, #ef4444)",
                              boxShadow: "0 0 8px rgba(249,115,22,0.4)",
                            }}
                            data-ocid={`cart.primary_button.${i + 1}`}
                          >
                            <Plus className="w-3 h-3" />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>

              {cartCount > 0 && (
                <div
                  className="p-5 space-y-4"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <div className="space-y-2.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Subtotal</span>
                      <span className="font-semibold text-white/80">
                        ₹{cartTotal.toString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Delivery Fee</span>
                      <span className="font-semibold text-white/80">₹30</span>
                    </div>
                    <Separator
                      style={{ background: "rgba(255,255,255,0.08)" }}
                    />
                    <div className="flex justify-between font-bold text-base">
                      <span className="text-white">Total</span>
                      <span
                        className="font-extrabold text-lg"
                        style={{
                          background:
                            "linear-gradient(135deg, #f97316, #ef4444)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        ₹{grandTotal.toString()}
                      </span>
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setPaymentOpen(true)}
                    className="w-full rounded-2xl text-white font-extrabold text-base relative overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
                      height: "52px",
                      boxShadow: "0 0 20px rgba(249,115,22,0.4)",
                    }}
                    data-ocid="cart.submit_button"
                  >
                    Place Order • ₹{grandTotal.toString()}
                  </motion.button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <PaymentModal
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        cartItems={cartItems}
        cartTotal={cartTotal}
        onSuccess={handlePaymentSuccess}
      />
    </>
  );
}
