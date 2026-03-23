import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { Header } from "./components/Header";
import { SplashScreen } from "./components/SplashScreen";
import { WhatsAppSupportButton } from "./components/WhatsAppSupportButton";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import type { CartItem } from "./contexts/CartContext";
import { OrderProvider, useOrderContext } from "./contexts/OrderContext";
import { AdminPage } from "./pages/AdminPage";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { OrderTrackingPage } from "./pages/OrderTrackingPage";
import { RestaurantsPage } from "./pages/RestaurantsPage";
import { RiderPage } from "./pages/RiderPage";

type Page = "home" | "admin" | "restaurants" | "rider" | "orderTracking";

function AppInner() {
  const { isLoggedIn, phone: userPhone } = useAuth();
  const { placeOrder } = useOrderContext();
  const [splashDone, setSplashDone] = useState(false);
  const [page, setPage] = useState<Page>("home");
  const [cartOpen, setCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [lastOrderItems, setLastOrderItems] = useState<CartItem[]>([]);
  const [lastOrderTotal, setLastOrderTotal] = useState(0n);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

  const handlePlaceOrder = (items: CartItem[], total: bigint) => {
    setLastOrderItems(items);
    setLastOrderTotal(total);
    const orderItems = items.map((i) => ({
      name: i.name,
      price: Number(i.price),
      qty: i.quantity,
    }));
    const id = placeOrder({
      items: orderItems,
      total: Number(total),
      customerPhone: userPhone ?? "9999999999",
    });
    setActiveOrderId(id);
    setPage("orderTracking");
    setCartOpen(false);
  };

  if (!splashDone) {
    return <SplashScreen onComplete={() => setSplashDone(true)} />;
  }

  if (!isLoggedIn && page !== "admin" && page !== "rider") {
    return <LoginPage onLogin={() => setPage("home")} />;
  }

  const headerProps = {
    onCartClick: () => setCartOpen(true),
    onSearchChange: setSearchTerm,
    searchTerm,
    onAdminClick: () => setPage("admin"),
    onRestaurantsClick: () => setPage("restaurants"),
    onHomeClick: () => setPage("home"),
    onRiderClick: () => setPage("rider"),
  };

  return (
    <div className="min-h-screen flex flex-col">
      <title>InfiniteFoods — India Food Delivery</title>

      {page === "home" && (
        <>
          <Header {...headerProps} />
          <HomePage
            searchTerm={searchTerm}
            cartOpen={cartOpen}
            onCartClose={() => setCartOpen(false)}
            onPlaceOrder={handlePlaceOrder}
          />
        </>
      )}

      {page === "restaurants" && (
        <>
          <Header {...headerProps} />
          <RestaurantsPage />
        </>
      )}

      {page === "orderTracking" && (
        <OrderTrackingPage
          onBack={() => setPage("home")}
          orderItems={lastOrderItems}
          orderTotal={lastOrderTotal}
          orderId={activeOrderId}
        />
      )}

      {page === "rider" && <RiderPage onBack={() => setPage("home")} />}
      {page === "admin" && <AdminPage onBack={() => setPage("home")} />}

      {page !== "admin" && page !== "rider" && <WhatsAppSupportButton />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
          <AppInner />
          <Toaster richColors position="top-right" />
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
}
