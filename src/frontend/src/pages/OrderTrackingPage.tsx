import {
  Bike,
  CheckCircle,
  Clock,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { LiveDeliveryMap } from "../components/LiveDeliveryMap";
import type { CartItem } from "../contexts/CartContext";
import { useOrderContext } from "../contexts/OrderContext";

interface OrderTrackingPageProps {
  onBack: () => void;
  orderItems: CartItem[];
  orderTotal: bigint;
  orderId?: string | null;
}

const STATUS_STEPS = [
  { label: "Order Placed", sublabel: "We received your order", icon: "✅" },
  {
    label: "Restaurant Confirmed",
    sublabel: "Restaurant confirmed your order",
    icon: "🏪",
  },
  {
    label: "Rider Assigned",
    sublabel: "Delivery partner on the way",
    icon: "🛵",
  },
  {
    label: "Out for Delivery",
    sublabel: "Rider is heading your way",
    icon: "🗺️",
  },
  { label: "Delivered!", sublabel: "Enjoy your meal! 🎉", icon: "🎁" },
];

const STATUS_TO_STEP: Record<string, number> = {
  pending: 0,
  restaurant_confirmed: 1,
  rider_assigned: 2,
  picked_up: 3,
  delivered: 4,
  rejected: 0,
};

const RIDER = {
  name: "Rahul Kumar",
  phone: "+919876543210",
  bike: "DL 7C 4521",
  rating: 4.8,
};

export function OrderTrackingPage({
  onBack,
  orderItems,
  orderTotal,
  orderId,
}: OrderTrackingPageProps) {
  const { getOrderById, riders } = useOrderContext();
  const [eta, setEta] = useState(32);

  const order = orderId ? getOrderById(orderId) : null;
  const currentStep = order ? (STATUS_TO_STEP[order.status] ?? 0) : 0;
  const isDelivered = order?.status === "delivered";

  // Find assigned rider
  const assignedRider = order?.riderPhone
    ? riders.find((r) => r.phone === order.riderPhone)
    : null;

  useEffect(() => {
    const etaTimer = setInterval(
      () => setEta((e) => (e > 1 ? e - 1 : e)),
      60000,
    );
    return () => clearInterval(etaTimer);
  }, []);

  // Auto-advance step simulation (only if no real order)
  const [simStep, setSimStep] = useState(0);
  useEffect(() => {
    if (orderId) return; // Real order drives state
    const delays = [4000, 8000, 16000, 24000];
    const timers = delays.map((delay, i) =>
      setTimeout(() => setSimStep(i + 1), delay),
    );
    return () => timers.forEach(clearTimeout);
  }, [orderId]);

  const displayStep = order ? currentStep : simStep;
  const displayItems = order?.items
    ? order.items.map((i) => ({
        name: i.name,
        quantity: i.qty,
        price: BigInt(i.price),
      }))
    : orderItems.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
      }));
  const displayTotal = order ? BigInt(order.total) : orderTotal;

  const riderCoords = order?.riderCoords ?? null;
  const customerCoords = order?.customerCoords;
  const restaurantCoords = order?.restaurantCoords;

  return (
    <main
      className="min-h-screen pb-24 overflow-y-auto"
      style={{
        background: "linear-gradient(160deg, #050510 0%, #0a0a18 100%)",
      }}
    >
      {/* Header */}
      <div
        className="sticky top-0 z-40 px-4 py-3 flex items-center justify-between"
        style={{
          background: "rgba(5,5,16,0.9)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <button
          type="button"
          onClick={onBack}
          className="text-white/60 hover:text-white bg-transparent border-0 text-sm"
        >
          ← Back
        </button>
        <h1 className="text-white font-bold">Order Tracking</h1>
        <div className="w-16" />
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-5">
        {/* ETA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-5 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(239,68,68,0.1))",
            border: "1px solid rgba(249,115,22,0.2)",
          }}
          data-ocid="tracking.eta_card"
        >
          {isDelivered ? (
            <>
              <div className="text-5xl mb-2">🎉</div>
              <p className="text-white font-extrabold text-2xl">
                Order Delivered!
              </p>
              <p className="text-white/60 text-sm mt-1">
                Enjoy your delicious meal!
              </p>
            </>
          ) : (
            <>
              <div className="flex items-center justify-center gap-2 mb-1">
                <Clock className="w-5 h-5 text-orange-400" />
                <span className="text-orange-400 text-sm font-semibold">
                  Estimated Delivery
                </span>
              </div>
              <p className="text-white font-extrabold text-4xl">{eta} min</p>
              <p className="text-white/50 text-sm mt-1">
                Your food is on its way!
              </p>
            </>
          )}
        </motion.div>

        {/* Progress Steps */}
        <div
          className="rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          data-ocid="tracking.progress_section"
        >
          <div className="space-y-4">
            {STATUS_STEPS.map((step, i) => {
              const done = i < displayStep;
              const active = i === displayStep;
              return (
                <div key={step.label} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={{
                        scale: active ? [1, 1.2, 1] : 1,
                        transition: {
                          repeat: active ? Number.POSITIVE_INFINITY : 0,
                          duration: 1.5,
                        },
                      }}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-lg shrink-0"
                      style={{
                        background: done
                          ? "linear-gradient(135deg,#22c55e,#16a34a)"
                          : active
                            ? "linear-gradient(135deg,#f97316,#ef4444)"
                            : "rgba(255,255,255,0.07)",
                        boxShadow: active
                          ? "0 0 16px rgba(249,115,22,0.5)"
                          : done
                            ? "0 0 12px rgba(34,197,94,0.3)"
                            : "none",
                      }}
                    >
                      {done ? (
                        <CheckCircle className="w-5 h-5 text-white" />
                      ) : (
                        <span>{step.icon}</span>
                      )}
                    </motion.div>
                    {i < STATUS_STEPS.length - 1 && (
                      <div
                        className="w-0.5 h-6 mt-1"
                        style={{
                          background: done
                            ? "#22c55e"
                            : "rgba(255,255,255,0.1)",
                        }}
                      />
                    )}
                  </div>
                  <div className="pt-1">
                    <p
                      className={`font-semibold text-sm ${done || active ? "text-white" : "text-white/30"}`}
                    >
                      {step.label}
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${active ? "text-orange-400" : done ? "text-green-400" : "text-white/20"}`}
                    >
                      {active ? "In progress..." : step.sublabel}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Map */}
        <LiveDeliveryMap
          restaurantCoords={restaurantCoords}
          customerCoords={customerCoords}
          riderCoords={riderCoords}
          showRider={displayStep >= 2}
          height="200px"
        />

        {/* Rider info */}
        {(displayStep >= 2 || order?.riderPhone) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            data-ocid="tracking.rider_card"
          >
            <p className="text-white/50 text-xs uppercase tracking-wider mb-3">
              Your Delivery Partner
            </p>
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg,#3b82f6,#1d4ed8)",
                }}
              >
                <Bike className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-bold">
                  {assignedRider?.name ?? RIDER.name}
                </p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-white/40 text-xs">{RIDER.bike}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-white/60 text-xs">
                      {RIDER.rating}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <a
                  href={`tel:${RIDER.phone}`}
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(34,197,94,0.2)",
                    border: "1px solid rgba(34,197,94,0.3)",
                  }}
                  data-ocid="tracking.call_rider_button"
                >
                  <Phone className="w-4 h-4 text-green-400" />
                </a>
                <a
                  href={`https://wa.me/${RIDER.phone.replace(/\D/g, "")}?text=Hello`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(34,197,94,0.2)",
                    border: "1px solid rgba(34,197,94,0.3)",
                  }}
                  data-ocid="tracking.message_rider_button"
                >
                  <MessageCircle className="w-4 h-4 text-green-400" />
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Order Summary */}
        {displayItems.length > 0 && (
          <div
            className="rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            data-ocid="tracking.order_summary"
          >
            <p className="text-white/50 text-xs uppercase tracking-wider mb-3">
              Order Summary
            </p>
            {displayItems.map((item, i) => (
              <div
                key={`${item.name}-${i}`}
                className="flex justify-between text-sm py-1.5 border-b border-white/5 last:border-0"
              >
                <span className="text-white/70">
                  {item.name}{" "}
                  <span className="text-white/30">x{item.quantity}</span>
                </span>
                <span className="text-white font-semibold">
                  ₹{(Number(item.price) * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
            <div className="flex justify-between mt-3 pt-3 border-t border-white/10">
              <span className="text-white font-bold">Total</span>
              <span className="text-orange-400 font-extrabold">
                ₹{displayTotal.toString()}
              </span>
            </div>
          </div>
        )}

        {/* Rate button */}
        {(isDelivered || displayStep === 4) && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onBack}
            className="w-full py-4 rounded-2xl font-extrabold text-white text-lg"
            style={{
              background: "linear-gradient(135deg,#f97316,#ef4444)",
              boxShadow: "0 8px 24px rgba(249,115,22,0.4)",
            }}
            data-ocid="tracking.rate_button"
          >
            ⭐ Rate Your Experience
          </motion.button>
        )}
      </div>
    </main>
  );
}
