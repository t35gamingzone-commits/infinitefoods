import { MapPin, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CartItem } from "../contexts/CartContext";
import { LiveMapModal } from "./LiveMapModal";

const WHATSAPP_NUMBER = "7834927548";

const CONFETTI_COLORS = [
  "#f97316",
  "#ef4444",
  "#22c55e",
  "#3b82f6",
  "#eab308",
  "#a855f7",
  "#ec4899",
];

const CONFETTI_COUNT = 80;

interface OrderConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderTotal: bigint;
  orderItems: CartItem[];
}

function ConfettiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = Array.from({ length: CONFETTI_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 3,
      color:
        CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 3 + 2,
      spin: (Math.random() - 0.5) * 0.2,
      drift: (Math.random() - 0.5) * 1.5,
    }));

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of pieces) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
        p.y += p.speed;
        p.x += p.drift;
        p.angle += p.spin;
        if (p.y > canvas.height) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

export function OrderConfirmModal({
  isOpen,
  onClose,
  orderTotal,
  orderItems,
}: OrderConfirmModalProps) {
  const [mapOpen, setMapOpen] = useState(false);

  const whatsappLink = useMemo(() => {
    if (orderItems.length === 0) return "https://wa.me/917834927548";
    const itemLines = orderItems
      .map(
        (item) =>
          `• ${item.name} x${item.quantity} = ₹${(item.price * BigInt(item.quantity)).toString()}`,
      )
      .join("\n");
    const message = `🍽️ *Naya Order - InfiniteFoods*\n\n${itemLines}\n\n🚚 Delivery Fee: ₹30\n💰 *Total: ₹${orderTotal.toString()}*\n\nKripya delivery address aur time confirm karein. 🙏`;
    return `https://wa.me/917834927548?text=${encodeURIComponent(message)}`;
  }, [orderItems, orderTotal]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Confetti backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(20,0,5,0.9) 100%)",
                backdropFilter: "blur(6px)",
              }}
              onClick={onClose}
            >
              <ConfettiCanvas />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.75, y: 30 }}
              transition={{ type: "spring", damping: 20, stiffness: 280 }}
              className="relative rounded-3xl p-8 max-w-md w-full text-center overflow-hidden"
              style={{
                background:
                  "linear-gradient(160deg, #1a0a00 0%, #0f0005 50%, #001a05 100%)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow:
                  "0 0 60px rgba(243,106,31,0.3), 0 0 120px rgba(34,197,94,0.15), 0 30px 80px rgba(0,0,0,0.5)",
              }}
              data-ocid="order.dialog"
            >
              {/* Glow bg */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 20%, rgba(243,106,31,0.12) 0%, transparent 60%)",
                }}
              />

              {/* Close */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.1, rotate: 90 }}
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center z-10"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.6)",
                }}
                data-ocid="order.close_button"
              >
                <X className="w-4 h-4" />
              </motion.button>

              {/* Success icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.15, type: "spring", damping: 12 }}
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 relative"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(34,197,94,0.2), rgba(34,197,94,0.05))",
                  border: "2px solid rgba(34,197,94,0.4)",
                  boxShadow:
                    "0 0 25px rgba(34,197,94,0.4), 0 0 50px rgba(34,197,94,0.2)",
                }}
              >
                <span className="text-4xl">🎉</span>
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <motion.div
                    key={deg}
                    className="absolute w-1.5 h-1.5 rounded-full bg-yellow-400"
                    style={{
                      top: "50%",
                      left: "50%",
                      marginTop: "-3px",
                      marginLeft: "-3px",
                      boxShadow: "0 0 4px rgba(250,204,21,0.9)",
                    }}
                    animate={{
                      x: [0, Math.cos((deg * Math.PI) / 180) * 40],
                      y: [0, Math.sin((deg * Math.PI) / 180) * 40],
                      opacity: [1, 0],
                      scale: [1, 0],
                    }}
                    transition={{
                      duration: 0.8,
                      delay: 0.3 + deg / 600,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 2,
                    }}
                  />
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2
                  className="text-2xl font-display font-extrabold mb-1"
                  style={{
                    background:
                      "linear-gradient(135deg, #ffffff, #ffb380, #f97316)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Order Placed! 🎊
                </h2>
                <p className="text-white/50 text-sm mb-1">
                  Total:{" "}
                  <span className="font-bold text-orange-400">
                    ₹{orderTotal.toString()}
                  </span>
                </p>
                <p className="text-white/40 text-xs mb-4">
                  Contact us on WhatsApp to confirm your delivery
                </p>

                {/* Order summary */}
                {orderItems.length > 0 && (
                  <div
                    className="rounded-2xl p-3 mb-4 text-left"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">
                      Your Order
                    </p>
                    <div className="space-y-1 max-h-36 overflow-y-auto">
                      {orderItems.map((item) => (
                        <div
                          key={item.id.toString()}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="text-white/80 truncate mr-2">
                            {item.emoji} {item.name}
                            <span className="text-white/40 ml-1">
                              ×{item.quantity}
                            </span>
                          </span>
                          <span className="text-orange-400 font-semibold shrink-0">
                            ₹{(item.price * BigInt(item.quantity)).toString()}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div
                      className="flex justify-between text-xs mt-2 pt-2"
                      style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      <span className="text-white/40">Delivery Fee</span>
                      <span className="text-white/60">₹30</span>
                    </div>
                  </div>
                )}

                {/* WhatsApp CTA */}
                <motion.a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="block w-full rounded-2xl p-5 mb-3 text-center relative overflow-hidden"
                  style={{
                    background: "linear-gradient(135deg, #16a34a, #15803d)",
                    boxShadow:
                      "0 0 25px rgba(34,197,94,0.45), 0 8px 30px rgba(0,0,0,0.3)",
                  }}
                  data-ocid="order.primary_button"
                >
                  {/* Shimmer */}
                  <div className="absolute inset-0 overflow-hidden rounded-2xl">
                    <motion.div
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatDelay: 1,
                      }}
                      className="absolute top-0 bottom-0 w-20"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
                      }}
                    />
                  </div>
                  <div className="relative flex items-center justify-center gap-3">
                    <span className="text-2xl">💬</span>
                    <div>
                      <div className="text-white font-extrabold text-2xl tracking-wider">
                        {WHATSAPP_NUMBER}
                      </div>
                      <div className="text-green-200 text-xs font-medium">
                        Tap to Chat on WhatsApp
                      </div>
                    </div>
                  </div>
                </motion.a>

                {/* Track Order button */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setMapOpen(true)}
                  className="block w-full rounded-2xl py-3 mb-3 font-bold text-sm text-white relative overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(249,115,22,0.2), rgba(239,68,68,0.15))",
                    border: "1px solid rgba(249,115,22,0.3)",
                  }}
                  data-ocid="order.secondary_button"
                >
                  <span className="flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-400" />
                    <span className="text-orange-300">
                      Track Your Order on Map
                    </span>
                  </span>
                </motion.button>

                <p
                  className="text-sm text-white/50 mb-5"
                  style={{ lineHeight: 1.6 }}
                >
                  📦 Your order is confirmed! Please contact us on WhatsApp:{" "}
                  <span className="text-green-400 font-bold">
                    {WHATSAPP_NUMBER}
                  </span>{" "}
                  to confirm your delivery address and time.
                </p>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl font-semibold text-sm"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "rgba(255,255,255,0.7)",
                  }}
                  data-ocid="order.cancel_button"
                >
                  Continue Shopping
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <LiveMapModal isOpen={mapOpen} onClose={() => setMapOpen(false)} />
    </>
  );
}
