import { Separator } from "@/components/ui/separator";
import {
  Banknote,
  CheckCircle,
  ChevronRight,
  CreditCard,
  RefreshCw,
  Smartphone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { CartItem } from "../contexts/CartContext";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  cartTotal: bigint;
  onSuccess: () => void;
}

type PaymentMethod = "upi" | "card" | "cod";

const UPI_APPS = [
  { name: "GPay", color: "#4285F4", letter: "G" },
  { name: "PhonePe", color: "#5F259F", letter: "P" },
  { name: "Paytm", color: "#00BAF2", letter: "T" },
];

export function PaymentModal({
  isOpen,
  onClose,
  cartItems,
  cartTotal,
  onSuccess,
}: PaymentModalProps) {
  const [method, setMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  const total = cartTotal + 30n;

  const handlePay = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setPaid(true);
      setTimeout(() => {
        setPaid(false);
        onSuccess();
      }, 1500);
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl overflow-hidden max-h-[90vh] overflow-y-auto"
            style={{
              background: "linear-gradient(160deg, #0f0020 0%, #1a0030 100%)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
            data-ocid="payment.panel"
          >
            <div
              className="flex items-center justify-between p-5"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div>
                <h2 className="text-white font-bold text-lg">Payment</h2>
                <p className="text-white/40 text-sm">
                  {cartItems.length} items • ₹{total.toString()}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-white/60 hover:text-white"
                style={{ background: "rgba(255,255,255,0.08)" }}
                data-ocid="payment.close_button"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div
                className="rounded-2xl p-4 space-y-2"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                {cartItems.map((item) => (
                  <div
                    key={item.id.toString()}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-white/70">
                      {item.emoji} {item.name} ×{item.quantity}
                    </span>
                    <span className="text-white/80 font-semibold">
                      ₹{(item.price * BigInt(item.quantity)).toString()}
                    </span>
                  </div>
                ))}
                <Separator style={{ background: "rgba(255,255,255,0.06)" }} />
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Delivery fee</span>
                  <span className="text-white/60">₹30</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span className="text-white">Total</span>
                  <span style={{ color: "#f97316" }}>₹{total.toString()}</span>
                </div>
              </div>

              <div>
                <p className="text-white/50 text-sm font-medium mb-3">
                  Payment method chuniye
                </p>
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setMethod("upi")}
                    className="w-full rounded-2xl p-4 text-left transition-all"
                    style={{
                      background:
                        method === "upi"
                          ? "rgba(249,115,22,0.1)"
                          : "rgba(255,255,255,0.04)",
                      border: `1px solid ${method === "upi" ? "rgba(249,115,22,0.4)" : "rgba(255,255,255,0.07)"}`,
                    }}
                    data-ocid="payment.upi_option"
                  >
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-5 h-5 text-orange-400" />
                      <div className="flex-1">
                        <p className="text-white font-semibold text-sm">UPI</p>
                        <p className="text-white/40 text-xs">
                          GPay, PhonePe, Paytm
                        </p>
                      </div>
                      {method === "upi" && (
                        <CheckCircle className="w-5 h-5 text-orange-400" />
                      )}
                    </div>
                    {method === "upi" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-3 space-y-2"
                      >
                        <div className="flex gap-2">
                          {UPI_APPS.map((app) => (
                            <div
                              key={app.name}
                              className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl"
                              style={{
                                background: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.1)",
                              }}
                            >
                              <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-extrabold text-sm"
                                style={{ background: app.color }}
                              >
                                {app.letter}
                              </div>
                              <span className="text-white/50 text-xs">
                                {app.name}
                              </span>
                            </div>
                          ))}
                        </div>
                        <input
                          type="text"
                          placeholder="UPI ID (e.g. name@upi)"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
                          style={{
                            background: "rgba(255,255,255,0.08)",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                          data-ocid="payment.upi_input"
                        />
                      </motion.div>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod("card")}
                    className="w-full rounded-2xl p-4 text-left transition-all"
                    style={{
                      background:
                        method === "card"
                          ? "rgba(139,92,246,0.1)"
                          : "rgba(255,255,255,0.04)",
                      border: `1px solid ${method === "card" ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.07)"}`,
                    }}
                    data-ocid="payment.card_option"
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-purple-400" />
                      <div className="flex-1">
                        <p className="text-white font-semibold text-sm">
                          Credit / Debit Card
                        </p>
                        <p className="text-white/40 text-xs">
                          Visa, Mastercard, RuPay
                        </p>
                      </div>
                      {method === "card" && (
                        <CheckCircle className="w-5 h-5 text-purple-400" />
                      )}
                    </div>
                    {method === "card" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-3 space-y-2"
                      >
                        <input
                          type="tel"
                          placeholder="Card number"
                          maxLength={19}
                          value={cardNum}
                          onChange={(e) =>
                            setCardNum(
                              e.target.value
                                .replace(/\D/g, "")
                                .replace(/(\d{4})/g, "$1 ")
                                .trim()
                                .slice(0, 19),
                            )
                          }
                          className="w-full h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
                          style={{
                            background: "rgba(255,255,255,0.08)",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                          data-ocid="payment.card_input"
                        />
                        <div className="flex gap-2">
                          <input
                            type="tel"
                            placeholder="MM/YY"
                            maxLength={5}
                            value={expiry}
                            onChange={(e) => {
                              const v = e.target.value.replace(/\D/g, "");
                              setExpiry(
                                v.length > 2
                                  ? `${v.slice(0, 2)}/${v.slice(2, 4)}`
                                  : v,
                              );
                            }}
                            className="flex-1 h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
                            style={{
                              background: "rgba(255,255,255,0.08)",
                              border: "1px solid rgba(255,255,255,0.1)",
                            }}
                            data-ocid="payment.expiry_input"
                          />
                          <input
                            type="tel"
                            placeholder="CVV"
                            maxLength={3}
                            value={cvv}
                            onChange={(e) =>
                              setCvv(
                                e.target.value.replace(/\D/g, "").slice(0, 3),
                              )
                            }
                            className="w-24 h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
                            style={{
                              background: "rgba(255,255,255,0.08)",
                              border: "1px solid rgba(255,255,255,0.1)",
                            }}
                            data-ocid="payment.cvv_input"
                          />
                        </div>
                      </motion.div>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod("cod")}
                    className="w-full rounded-2xl p-4 text-left transition-all"
                    style={{
                      background:
                        method === "cod"
                          ? "rgba(34,197,94,0.1)"
                          : "rgba(255,255,255,0.04)",
                      border: `1px solid ${method === "cod" ? "rgba(34,197,94,0.4)" : "rgba(255,255,255,0.07)"}`,
                    }}
                    data-ocid="payment.cod_option"
                  >
                    <div className="flex items-center gap-3">
                      <Banknote className="w-5 h-5 text-green-400" />
                      <div className="flex-1">
                        <p className="text-white font-semibold text-sm">
                          Cash on Delivery
                        </p>
                        <p className="text-white/40 text-xs">
                          Delivery par cash dein
                        </p>
                      </div>
                      {method === "cod" && (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {paid ? (
                  <motion.div
                    key="success"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center justify-center gap-3 h-14 rounded-2xl"
                    style={{
                      background: "linear-gradient(135deg, #16a34a, #15803d)",
                    }}
                  >
                    <CheckCircle className="w-6 h-6 text-white" />
                    <span className="text-white font-bold text-lg">
                      Payment Successful! 🎉
                    </span>
                  </motion.div>
                ) : (
                  <motion.button
                    key="pay"
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handlePay}
                    disabled={paying}
                    className="w-full h-14 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2"
                    style={{
                      background: "linear-gradient(135deg, #f97316, #ef4444)",
                      boxShadow: "0 0 20px rgba(249,115,22,0.4)",
                    }}
                    data-ocid="payment.pay_button"
                  >
                    {paying ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />{" "}
                        Processing...
                      </>
                    ) : (
                      <>
                        {method === "cod"
                          ? "Order Place Karo"
                          : `Pay \u20b9${total.toString()}`}
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
