import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { MenuItem } from "../backend.d";
import { CartSidebar } from "../components/CartSidebar";
import { CategoryRow } from "../components/CategoryRow";
import { Footer } from "../components/Footer";
import { HeroSection } from "../components/HeroSection";
import { MenuItemCard } from "../components/MenuItemCard";
import { OrderConfirmModal } from "../components/OrderConfirmModal";
import type { CartItem } from "../contexts/CartContext";
import { useCart } from "../contexts/CartContext";
import { CATEGORY_EMOJIS, SAMPLE_MENU } from "../data/sampleMenu";
import { useGetAllMenuItems } from "../hooks/useQueries";

interface HomePageProps {
  searchTerm: string;
  cartOpen: boolean;
  onCartClose: () => void;
  onPlaceOrder: (items: CartItem[], total: bigint) => void;
}

export function HomePage({
  searchTerm,
  cartOpen,
  onCartClose,
  onPlaceOrder,
}: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { cartTotal, cartItems, clearCart } = useCart();
  const [lastOrderTotal, setLastOrderTotal] = useState(0n);
  const [lastOrderItems, setLastOrderItems] = useState<CartItem[]>([]);

  const { data: backendItems } = useGetAllMenuItems();

  const menuItems = useMemo(() => {
    if (backendItems && backendItems.length > 0) {
      return backendItems.map((item: MenuItem) => ({
        ...item,
        emoji: CATEGORY_EMOJIS[item.category] ?? "🍽️",
      }));
    }
    return SAMPLE_MENU;
  }, [backendItems]);

  const filteredItems = useMemo(() => {
    let items = menuItems;
    if (selectedCategory !== "All")
      items = items.filter((i) => i.category === selectedCategory);
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q),
      );
    }
    return items;
  }, [menuItems, selectedCategory, searchTerm]);

  useEffect(() => {
    if (searchTerm.trim())
      menuRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [searchTerm]);

  const handleOrderNow = () =>
    menuRef.current?.scrollIntoView({ behavior: "smooth" });

  const handlePlaceOrder = () => {
    const total = cartTotal + 30n;
    setLastOrderTotal(total);
    setLastOrderItems([...cartItems]);
    clearCart();
    onCartClose();
    // Show WhatsApp confirm first, then go to tracking
    setOrderModalOpen(true);
  };

  const handleOrderConfirmed = () => {
    setOrderModalOpen(false);
    onPlaceOrder(lastOrderItems, lastOrderTotal);
  };

  return (
    <main
      className="min-h-screen flex flex-col"
      style={{ background: "#f9f6f2" }}
    >
      <HeroSection onOrderNow={handleOrderNow} />
      <CategoryRow selected={selectedCategory} onSelect={setSelectedCategory} />

      <section
        ref={menuRef}
        id="menu"
        className="flex-1 py-10"
        style={{
          background: "linear-gradient(180deg, #f9f4ef 0%, #fdf8f4 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2
                className="text-3xl font-display font-extrabold"
                style={{
                  background: "linear-gradient(135deg, #1a0a00, #8b3a0f)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {selectedCategory === "All"
                  ? "Popular Dishes 🔥"
                  : selectedCategory}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {filteredItems.length} item
                {filteredItems.length !== 1 ? "s" : ""} available
              </p>
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
              data-ocid="menu.empty_state"
            >
              <span className="text-7xl">🔍</span>
              <p className="mt-4 text-xl font-bold text-gray-700">
                No items found
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Try a different category or search term
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredItems.map((item, i) => (
                <MenuItemCard
                  key={item.id.toString()}
                  item={item as MenuItem & { emoji: string }}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />

      <CartSidebar
        isOpen={cartOpen}
        onClose={onCartClose}
        onPlaceOrder={handlePlaceOrder}
      />

      <OrderConfirmModal
        isOpen={orderModalOpen}
        onClose={handleOrderConfirmed}
        orderTotal={lastOrderTotal}
        orderItems={lastOrderItems}
      />
    </main>
  );
}
