import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Phone, Search, Star, Timer, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../contexts/CartContext";
import { CITIES, RESTAURANTS, type Restaurant } from "../data/restaurants";
import { SAMPLE_MENU } from "../data/sampleMenu";

export function RestaurantsPage() {
  const [selectedCity, setSelectedCity] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Restaurant | null>(null);

  const filtered = RESTAURANTS.filter((r) => {
    const matchCity = selectedCity === "All" || r.city === selectedCity;
    const matchSearch =
      !search.trim() ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(search.toLowerCase()) ||
      r.area.toLowerCase().includes(search.toLowerCase());
    return matchCity && matchSearch;
  });

  return (
    <main className="min-h-screen pb-20" style={{ background: "#0a0a0f" }}>
      {/* Header */}
      <div
        className="sticky top-0 z-30 px-4 py-4"
        style={{
          background: "rgba(10,10,15,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <h1 className="text-2xl font-extrabold text-white mb-3">
          🍽️ Restaurants Near You
        </h1>
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search restaurants, cuisines..."
            className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4 text-white/40" />
            </button>
          )}
        </div>
        {/* City filter */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {["All", ...CITIES].map((city) => (
            <button
              type="button"
              key={city}
              onClick={() => setSelectedCity(city)}
              className="shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
              style={{
                background:
                  selectedCity === city
                    ? "linear-gradient(135deg,#f97316,#ef4444)"
                    : "rgba(255,255,255,0.07)",
                color: selectedCity === city ? "#fff" : "rgba(255,255,255,0.5)",
                border:
                  selectedCity === city
                    ? "none"
                    : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-5">
        <p className="text-white/40 text-sm mb-4">
          {filtered.length} restaurants found
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((r, i) => (
            <motion.button
              type="button"
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setSelected(r)}
              className="text-left rounded-2xl overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={r.image}
                  alt={r.name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
                  }}
                />
                {!r.isOpen && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">Closed</span>
                  </div>
                )}
                <div className="absolute top-2 right-2">
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-bold"
                    style={{
                      background: r.isOpen
                        ? "rgba(34,197,94,0.9)"
                        : "rgba(239,68,68,0.9)",
                      color: "#fff",
                    }}
                  >
                    {r.isOpen ? "Open" : "Closed"}
                  </span>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white truncate">{r.name}</h3>
                    <p className="text-white/50 text-xs mt-0.5">
                      {r.cuisine} • {r.area}, {r.city}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 ml-2 shrink-0">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="text-white font-bold text-sm">
                      {r.rating}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1 text-white/40 text-xs">
                    <Timer className="w-3 h-3" />
                    {r.deliveryTime}
                  </div>
                  <span className="text-white/40 text-xs">
                    Min ₹{r.minOrder}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {r.tags.slice(0, 2).map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs bg-white/5 text-white/50 border-0 px-2"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-white/50">No restaurants found</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <RestaurantModal
            restaurant={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function RestaurantModal({
  restaurant: r,
  onClose,
}: { restaurant: Restaurant; onClose: () => void }) {
  const { addItem } = useCart();
  const menuItems = SAMPLE_MENU.slice(0, 8);

  const handleAdd = (item: (typeof menuItems)[0]) => {
    addItem({ ...item, emoji: "🍽️" });
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        className="min-h-screen"
        style={{ background: "#0d0d14" }}
      >
        {/* Cover */}
        <div className="relative h-56">
          <img
            src={r.image}
            alt={r.name}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, #0d0d14 0%, transparent 50%)",
            }}
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center text-white"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(8px)",
            }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-w-2xl mx-auto px-4 -mt-8 pb-20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-extrabold text-white">{r.name}</h2>
              <p className="text-white/50 text-sm">
                {r.cuisine} • {r.area}, {r.city}
              </p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-white font-bold">{r.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-white/50 text-sm">
                  <Timer className="w-3.5 h-3.5" />
                  {r.deliveryTime}
                </div>
                <span className="text-white/50 text-sm">Min ₹{r.minOrder}</span>
              </div>
            </div>
            <a
              href={`tel:${r.phone}`}
              className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm text-white"
              style={{
                background: "linear-gradient(135deg,#16a34a,#15803d)",
                boxShadow: "0 0 12px rgba(34,197,94,0.3)",
              }}
            >
              <Phone className="w-4 h-4" /> Call
            </a>
          </div>

          <h3 className="text-white font-bold text-lg mb-4">🍽️ Menu</h3>
          <div className="space-y-3">
            {menuItems.map((item) => (
              <div
                key={item.id.toString()}
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=120&q=80"
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm truncate">
                    {item.name}
                  </p>
                  <p className="text-white/40 text-xs truncate mt-0.5">
                    {item.description}
                  </p>
                  <p className="text-orange-400 font-bold text-sm mt-1">
                    ₹{item.price.toString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAdd(item)}
                  className="px-4 py-2 rounded-xl text-white font-bold text-sm shrink-0"
                  style={{
                    background: "linear-gradient(135deg,#f97316,#ef4444)",
                  }}
                >
                  +
                </button>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
