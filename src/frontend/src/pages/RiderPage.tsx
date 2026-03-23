import { Badge } from "@/components/ui/badge";
import {
  Bike,
  CheckCircle,
  LogIn,
  Package,
  Phone,
  Star,
  TrendingUp,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { LiveDeliveryMap } from "../components/LiveDeliveryMap";
import { useOrderContext } from "../contexts/OrderContext";

interface RiderPageProps {
  onBack: () => void;
}

const RIDER_OTP = "5678";

export function RiderPage({ onBack }: RiderPageProps) {
  const [step, setStep] = useState<"phone" | "otp" | "dashboard">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [isOnline, setIsOnline] = useState(true);

  const {
    riders,
    getPendingOrders,
    getOrdersForRider,
    acceptOrder,
    markPickedUp,
    markDelivered,
    rejectOrder,
  } = useOrderContext();

  const riderProfile = riders.find((r) => r.phone === phone);
  const pendingOrders = getPendingOrders();
  const myOrders = phone ? getOrdersForRider(phone) : [];
  const activeOrder = myOrders.find(
    (o) => o.status === "rider_assigned" || o.status === "picked_up",
  );
  const completedOrders = myOrders.filter((o) => o.status === "delivered");

  const handleSendOtp = () => {
    if (phone.length < 4) {
      toast.error("Phone number daalo");
      return;
    }
    toast.success("OTP bheja gaya! (Demo OTP: 5678)");
    setStep("otp");
  };

  const handleVerifyOtp = () => {
    if (otp !== RIDER_OTP) {
      setOtpError("Galat OTP! Demo OTP: 5678");
      return;
    }
    setOtpError("");
    setStep("dashboard");
    toast.success(`Welcome! ${riderProfile?.name ?? "Rider"} 🛵`);
  };

  if (step === "phone") {
    return (
      <main
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{
          background:
            "linear-gradient(160deg, #050515 0%, #0a0a20 50%, #000510 100%)",
        }}
      >
        <button
          type="button"
          onClick={onBack}
          className="absolute top-5 left-5 text-white/50 hover:text-white text-sm bg-transparent border-0"
          data-ocid="rider.back_button"
        >
          ← Back
        </button>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-8">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                boxShadow: "0 0 24px rgba(59,130,246,0.4)",
              }}
            >
              <Bike className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-white font-extrabold text-2xl">Rider Login</h1>
            <p className="text-white/40 text-sm mt-1">
              InfiniteFoods Delivery Partner
            </p>
          </div>
          <div
            className="rounded-2xl p-6 space-y-4"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(59,130,246,0.2)",
            }}
          >
            <div>
              <p className="text-white/60 text-sm mb-2">Phone Number</p>
              <div className="flex gap-2">
                <span
                  className="flex items-center px-3 rounded-xl text-white/60 text-sm"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  +91
                </span>
                <input
                  type="tel"
                  placeholder="Phone number (9001, 9002, 9003)"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  className="flex-1 h-11 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(59,130,246,0.2)",
                  }}
                  data-ocid="rider.phone_input"
                />
              </div>
              <p className="text-white/30 text-xs mt-1">
                Demo phones: 9001, 9002, 9003
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSendOtp}
              className="w-full h-12 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                boxShadow: "0 0 16px rgba(59,130,246,0.3)",
              }}
              data-ocid="rider.send_otp_button"
            >
              <LogIn className="w-4 h-4" /> OTP Bhejo
            </motion.button>
          </div>
        </motion.div>
      </main>
    );
  }

  if (step === "otp") {
    return (
      <main
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{
          background:
            "linear-gradient(160deg, #050515 0%, #0a0a20 50%, #000510 100%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">📱</div>
            <h1 className="text-white font-extrabold text-xl">
              OTP Verify Karo
            </h1>
            <p className="text-white/40 text-sm mt-1">
              +91 {phone} par bheja gaya
            </p>
          </div>
          <div
            className="rounded-2xl p-6 space-y-4"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(59,130,246,0.2)",
            }}
          >
            <input
              type="tel"
              placeholder="4-digit OTP"
              maxLength={4}
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 4));
                setOtpError("");
              }}
              className="w-full h-14 rounded-xl px-3 text-white text-2xl text-center tracking-[0.5em] placeholder:text-white/25 placeholder:text-base placeholder:tracking-normal outline-none"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: `1px solid ${otpError ? "rgba(239,68,68,0.5)" : "rgba(59,130,246,0.2)"}`,
              }}
              data-ocid="rider.otp_input"
            />
            {otpError && (
              <p className="text-red-400 text-sm" data-ocid="rider.otp_error">
                {otpError}
              </p>
            )}
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleVerifyOtp}
              className="w-full h-12 rounded-xl text-white font-bold text-sm"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
              }}
              data-ocid="rider.verify_otp_button"
            >
              Verify & Login
            </motion.button>
            <button
              type="button"
              onClick={() => setStep("phone")}
              className="w-full text-white/40 text-sm bg-transparent border-0"
            >
              ← Phone number change karo
            </button>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen pb-20"
      style={{
        background:
          "linear-gradient(160deg, #00080f 0%, #001018 50%, #001f10 100%)",
      }}
    >
      {/* Header */}
      <div
        className="sticky top-0 z-40 px-4 py-3"
        style={{
          background: "rgba(0,10,20,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="text-white/60 hover:text-white bg-transparent border-0 text-sm"
              data-ocid="rider.back_button"
            >
              ←
            </button>
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                boxShadow: "0 0 12px rgba(59,130,246,0.4)",
              }}
            >
              <Bike className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Rider Dashboard</p>
              <p className="text-white/40 text-xs">
                {riderProfile?.name ?? phone}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsOnline((s) => !s);
              toast(
                isOnline ? "Ab aap offline hain" : "Ab aap online hain! 🟢",
              );
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm text-white transition-all"
            style={{
              background: isOnline
                ? "linear-gradient(135deg, #16a34a, #15803d)"
                : "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: isOnline ? "0 0 12px rgba(34,197,94,0.4)" : "none",
            }}
            data-ocid="rider.toggle"
          >
            <span
              className={`w-2 h-2 rounded-full ${isOnline ? "bg-white" : "bg-white/30"}`}
            />
            {isOnline ? "Online" : "Offline"}
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-5 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              icon: <Package className="w-5 h-5" />,
              label: "Delivered",
              value: completedOrders.length,
              color: "#f97316",
            },
            {
              icon: <TrendingUp className="w-5 h-5" />,
              label: "Earnings",
              value: `₹${completedOrders.length * 45}`,
              color: "#16a34a",
            },
            {
              icon: <Star className="w-5 h-5" />,
              label: "Rating",
              value: "4.8",
              color: "#eab308",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-4 text-center"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div
                className="flex justify-center mb-1"
                style={{ color: stat.color }}
              >
                {stat.icon}
              </div>
              <p className="text-white font-extrabold text-xl">{stat.value}</p>
              <p className="text-white/40 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Active order */}
        {activeOrder && (
          <div>
            <h2 className="text-white font-bold mb-3">🔥 Active Delivery</h2>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl p-4 space-y-4"
              style={{
                background: "rgba(34,197,94,0.07)",
                border: "1px solid rgba(34,197,94,0.25)",
              }}
              data-ocid="rider.active_order.1"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white font-bold">
                    {activeOrder.restaurantName}
                  </p>
                  <p className="text-white/50 text-xs">
                    {activeOrder.items.length} items • ₹{activeOrder.total}
                  </p>
                </div>
                <Badge
                  className="text-xs font-bold"
                  style={{
                    background:
                      activeOrder.status === "picked_up"
                        ? "rgba(249,115,22,0.2)"
                        : "rgba(34,197,94,0.2)",
                    color:
                      activeOrder.status === "picked_up"
                        ? "#f97316"
                        : "#22c55e",
                    border: `1px solid ${activeOrder.status === "picked_up" ? "rgba(249,115,22,0.3)" : "rgba(34,197,94,0.3)"}`,
                  }}
                >
                  {activeOrder.status === "picked_up"
                    ? "Out for Delivery"
                    : "Rider Assigned"}
                </Badge>
              </div>

              <LiveDeliveryMap
                restaurantCoords={activeOrder.restaurantCoords}
                customerCoords={activeOrder.customerCoords}
                riderCoords={activeOrder.riderCoords}
                height="180px"
              />

              <div className="flex gap-2">
                {activeOrder.status === "rider_assigned" && (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      markPickedUp(activeOrder.id);
                      toast.success("Food pick up kar liya! 🍱");
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-white text-sm"
                    style={{
                      background: "linear-gradient(135deg, #f97316, #ef4444)",
                      boxShadow: "0 0 10px rgba(249,115,22,0.3)",
                    }}
                    data-ocid="rider.pickup_button.1"
                  >
                    <Package className="w-4 h-4" /> Mark Picked Up
                  </motion.button>
                )}
                {activeOrder.status === "picked_up" && (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      markDelivered(activeOrder.id);
                      toast.success("Order deliver ho gaya! 🎉");
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-white text-sm"
                    style={{
                      background: "linear-gradient(135deg, #16a34a, #15803d)",
                      boxShadow: "0 0 10px rgba(34,197,94,0.3)",
                    }}
                    data-ocid="rider.deliver_button.1"
                  >
                    <CheckCircle className="w-4 h-4" /> Mark Delivered
                  </motion.button>
                )}
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}

        {/* Pending orders */}
        {isOnline && pendingOrders.length > 0 && !activeOrder && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <h2 className="text-white font-bold">
                Naye Orders ({pendingOrders.length})
              </h2>
            </div>
            <div className="space-y-3">
              <AnimatePresence>
                {pendingOrders.map((order, i) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-2xl p-4"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(249,115,22,0.2)",
                    }}
                    data-ocid={`rider.order.${i + 1}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-white font-bold">
                          {order.restaurantName}
                        </p>
                        <p className="text-white/50 text-xs">
                          {order.items.length} items
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-orange-400 font-extrabold">
                          ₹{Math.round(order.total * 0.1)}
                        </p>
                        <p className="text-white/40 text-xs">Payout</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {order.items.slice(0, 3).map((item) => (
                        <span
                          key={item.name}
                          className="text-xs px-2 py-0.5 rounded-full text-white/50"
                          style={{
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.08)",
                          }}
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/60 text-sm mb-3">
                      Total: ₹{order.total}
                    </p>
                    <div className="flex gap-2">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          acceptOrder(order.id, phone);
                          toast.success("Order accept kar liya! 🛵");
                        }}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-white text-sm"
                        style={{
                          background:
                            "linear-gradient(135deg, #16a34a, #15803d)",
                          boxShadow: "0 0 10px rgba(34,197,94,0.3)",
                        }}
                        data-ocid={`rider.accept_button.${i + 1}`}
                      >
                        <CheckCircle className="w-4 h-4" /> Accept
                      </motion.button>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          rejectOrder(order.id);
                          toast.info("Order reject kar diya");
                        }}
                        className="px-5 py-2.5 rounded-xl font-semibold text-sm text-red-400"
                        style={{
                          background: "rgba(239,68,68,0.1)",
                          border: "1px solid rgba(239,68,68,0.25)",
                        }}
                        data-ocid={`rider.reject_button.${i + 1}`}
                      >
                        <X className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {!isOnline && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">😴</div>
            <p className="text-white/60 font-semibold">Aap offline hain</p>
            <p className="text-white/30 text-sm mt-1">
              Online ho jaiye naye orders ke liye
            </p>
          </motion.div>
        )}

        {isOnline && pendingOrders.length === 0 && !activeOrder && (
          <motion.div className="text-center py-16">
            <div className="text-6xl mb-4">🛵</div>
            <p className="text-white/60 font-semibold">Koi order nahi abhi</p>
            <p className="text-white/30 text-sm mt-1">
              Naye orders ka wait karo...
            </p>
          </motion.div>
        )}

        {/* Completed Orders */}
        {completedOrders.length > 0 && (
          <div>
            <h2 className="text-white font-bold mb-3">
              ✅ Completed ({completedOrders.length})
            </h2>
            <div className="space-y-2">
              {completedOrders.map((order, i) => (
                <div
                  key={order.id}
                  className="rounded-xl p-3 flex items-center justify-between"
                  style={{
                    background: "rgba(34,197,94,0.05)",
                    border: "1px solid rgba(34,197,94,0.1)",
                  }}
                  data-ocid={`rider.completed.${i + 1}`}
                >
                  <div>
                    <p className="text-white/80 text-sm font-semibold">
                      {order.restaurantName}
                    </p>
                    <p className="text-white/30 text-xs">
                      {order.items.length} items • ₹{order.total}
                    </p>
                  </div>
                  <span className="text-green-400 font-bold text-sm">
                    +₹{Math.round(order.total * 0.1)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
