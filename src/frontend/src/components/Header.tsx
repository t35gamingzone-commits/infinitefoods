import { Input } from "@/components/ui/input";
import {
  Bell,
  Bike,
  Flame,
  LogOut,
  MapPin,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

const NOTIFICATIONS = [
  {
    id: 1,
    text: "Your order #1234 is confirmed! 🎉",
    time: "2 min ago",
    read: false,
  },
  {
    id: 2,
    text: "Food is being prepared... 👨‍🍳",
    time: "8 min ago",
    read: false,
  },
  {
    id: 3,
    text: "Rider Rahul is on the way! 🛵",
    time: "15 min ago",
    read: true,
  },
  {
    id: 4,
    text: "Order delivered! Rate your experience ⭐",
    time: "1 hr ago",
    read: true,
  },
];

interface HeaderProps {
  onCartClick: () => void;
  onSearchChange: (term: string) => void;
  searchTerm: string;
  onAdminClick: () => void;
  onRestaurantsClick?: () => void;
  onHomeClick?: () => void;
  onRiderClick?: () => void;
}

export function Header({
  onCartClick,
  onSearchChange,
  searchTerm,
  onAdminClick,
  onRestaurantsClick,
  onHomeClick,
  onRiderClick,
}: HeaderProps) {
  const { cartCount, cartTotal } = useCart();
  const { isLoggedIn, phone, location, logout } = useAuth();
  const prevCount = useRef(cartCount);
  const [pulse, setPulse] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (cartCount > prevCount.current) {
      setPulse(true);
      const t = setTimeout(() => setPulse(false), 600);
      prevCount.current = cartCount;
      return () => clearTimeout(t);
    }
    prevCount.current = cartCount;
  }, [cartCount]);

  return (
    <header className="sticky top-0 z-50 header-glass">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-3">
        {/* Logo */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 cursor-pointer shrink-0 bg-transparent border-0 p-0"
          onClick={
            onHomeClick ??
            (() => window.scrollTo({ top: 0, behavior: "smooth" }))
          }
          data-ocid="nav.link"
        >
          <motion.div
            animate={pulse ? { rotate: [0, -10, 10, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #f97316, #ef4444)",
              boxShadow:
                "0 0 12px rgba(249,115,22,0.5), 0 0 25px rgba(249,115,22,0.25)",
            }}
          >
            <Flame className="w-5 h-5 text-white" />
          </motion.div>
          <span
            className="font-display font-extrabold text-xl hidden sm:block"
            style={{
              background: "linear-gradient(135deg, #ffffff, #ffb380, #f97316)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            InfiniteFoods 🔥
          </span>
        </motion.button>

        {/* Location */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-white/70 shrink-0"
        >
          <MapPin className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-semibold text-white/90">{location}</span>
        </motion.div>

        {/* Search */}
        <div className="flex-1 max-w-lg relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <Input
            placeholder="Search dishes, categories..."
            className="pl-9 bg-white/8 border-white/12 text-white placeholder:text-white/35 focus-visible:ring-1 focus-visible:ring-orange-500/50 focus-visible:border-orange-500/40 h-9 rounded-full"
            style={{ background: "rgba(255,255,255,0.06)" }}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            data-ocid="header.search_input"
          />
        </div>

        {/* Restaurants */}
        {onRestaurantsClick && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestaurantsClick}
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full bg-transparent border-0"
            style={{
              background: "rgba(249,115,22,0.1)",
              border: "1px solid rgba(249,115,22,0.2)",
              color: "#fb923c",
            }}
            data-ocid="nav.link"
          >
            <MapPin className="w-3.5 h-3.5" /> Restaurants
          </motion.button>
        )}

        {/* Rider */}
        {onRiderClick && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRiderClick}
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.2)",
              color: "#4ade80",
            }}
            data-ocid="nav.link"
          >
            <Bike className="w-3.5 h-3.5" /> Rider
          </motion.button>
        )}

        {/* Notifications */}
        <div className="relative">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setNotifOpen((o) => !o);
              if (!notifOpen)
                setNotifications((n) => n.map((x) => ({ ...x, read: true })));
            }}
            className="relative w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
            data-ocid="nav.notifications_button"
          >
            <Bell className="w-4 h-4 text-white/70" />
            {unreadCount > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{
                  background: "linear-gradient(135deg,#f97316,#ef4444)",
                }}
              >
                {unreadCount}
              </span>
            )}
          </motion.button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 top-12 w-80 rounded-2xl overflow-hidden z-50"
                style={{
                  background: "rgba(15,15,25,0.97)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
                }}
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
                  <span className="text-white font-bold text-sm">
                    Notifications
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-white/40 hover:text-white bg-transparent border-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {NOTIFICATIONS.map((n) => (
                  <div
                    key={n.id}
                    className="px-4 py-3 border-b border-white/5 last:border-0 flex gap-3 items-start"
                  >
                    <div
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{
                        background: n.read
                          ? "rgba(255,255,255,0.15)"
                          : "#f97316",
                      }}
                    />
                    <div>
                      <p className="text-white/80 text-sm">{n.text}</p>
                      <p className="text-white/30 text-xs mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User / Admin */}
        {isLoggedIn ? (
          <div className="hidden sm:flex items-center gap-2">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <User className="w-3.5 h-3.5 text-white/60" />
              <span className="text-white/70 text-sm font-semibold">
                {phone?.slice(-4)}
              </span>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={logout}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-transparent border border-white/10 text-white/40 hover:text-white/80"
              data-ocid="nav.logout_button"
            >
              <LogOut className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        ) : (
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAdminClick}
            className="hidden sm:block text-sm text-white/50 hover:text-orange-400 transition-colors bg-transparent border-0 font-medium"
            data-ocid="nav.link"
          >
            Admin
          </motion.button>
        )}

        {/* Cart */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          onClick={onCartClick}
          className="relative flex items-center gap-2 rounded-full px-4 h-9 font-bold text-sm text-white shrink-0"
          style={{
            background: "linear-gradient(135deg, #f97316, #ef4444)",
            boxShadow: pulse
              ? "0 0 20px rgba(249,115,22,0.7)"
              : "0 0 12px rgba(249,115,22,0.35), 0 4px 15px rgba(0,0,0,0.3)",
            transition: "box-shadow 0.3s ease",
          }}
          data-ocid="cart.open_modal_button"
        >
          <motion.div
            animate={pulse ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.4 }}
          >
            <ShoppingCart className="w-4 h-4" />
          </motion.div>
          <AnimatePresence mode="wait">
            {cartCount > 0 ? (
              <motion.span
                key="count"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="font-semibold"
              >
                {cartCount} • ₹{cartTotal.toString()}
              </motion.span>
            ) : (
              <motion.span key="empty">Cart</motion.span>
            )}
          </AnimatePresence>
          {cartCount > 0 && (
            <motion.span
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
              className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-yellow-400"
              style={{ boxShadow: "0 0 6px rgba(250,204,21,0.8)" }}
            />
          )}
        </motion.button>
      </div>
    </header>
  );
}
