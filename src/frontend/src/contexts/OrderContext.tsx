import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export type OrderStatus =
  | "pending"
  | "restaurant_confirmed"
  | "rider_assigned"
  | "picked_up"
  | "delivered"
  | "rejected";

export interface OrderItem {
  name: string;
  price: number;
  qty: number;
}

export interface Order {
  id: string;
  customerPhone: string;
  riderPhone: string | null;
  restaurantName: string;
  restaurantCoords: { lat: number; lng: number };
  customerCoords: { lat: number; lng: number };
  riderCoords: { lat: number; lng: number } | null;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: number;
}

export interface Rider {
  id: string;
  name: string;
  phone: string;
  area: string;
  isOnline: boolean;
  coords: { lat: number; lng: number };
}

export interface Restaurant {
  id: string;
  name: string;
  city: string;
  cuisine: string;
  address: string;
  phone: string;
  coords: { lat: number; lng: number };
}

interface OrderContextType {
  orders: Order[];
  riders: Rider[];
  restaurants: Restaurant[];
  placeOrder: (params: {
    items: OrderItem[];
    total: number;
    customerPhone: string;
    restaurantName?: string;
  }) => string;
  acceptOrder: (orderId: string, riderPhone: string) => void;
  markPickedUp: (orderId: string) => void;
  markDelivered: (orderId: string) => void;
  rejectOrder: (orderId: string) => void;
  addRider: (rider: Omit<Rider, "id">) => void;
  addRestaurant: (restaurant: Omit<Restaurant, "id">) => void;
  toggleRiderOnline: (riderId: string) => void;
  getOrderById: (id: string) => Order | undefined;
  getOrdersForRider: (phone: string) => Order[];
  getPendingOrders: () => Order[];
}

const OrderContext = createContext<OrderContextType | null>(null);

const DEMO_RIDERS: Rider[] = [
  {
    id: "r1",
    name: "Raju Bhaiya",
    phone: "9001",
    area: "Connaught Place",
    isOnline: true,
    coords: { lat: 28.6292, lng: 77.2175 },
  },
  {
    id: "r2",
    name: "Suresh Kumar",
    phone: "9002",
    area: "Karol Bagh",
    isOnline: true,
    coords: { lat: 28.6519, lng: 77.1909 },
  },
  {
    id: "r3",
    name: "Mohan Singh",
    phone: "9003",
    area: "Lajpat Nagar",
    isOnline: false,
    coords: { lat: 28.5677, lng: 77.2433 },
  },
];

const DEMO_RESTAURANTS: Restaurant[] = [
  {
    id: "rest1",
    name: "Punjab Grill",
    city: "Delhi",
    cuisine: "North Indian",
    address: "Connaught Place, Delhi",
    phone: "9876540001",
    coords: { lat: 28.6289, lng: 77.2203 },
  },
  {
    id: "rest2",
    name: "Paradise Biryani",
    city: "Hyderabad",
    cuisine: "Biryani",
    address: "Secunderabad, Hyderabad",
    phone: "9876540002",
    coords: { lat: 17.4399, lng: 78.4983 },
  },
  {
    id: "rest3",
    name: "MTR 1924",
    city: "Bangalore",
    cuisine: "South Indian",
    address: "Lalbagh Road, Bangalore",
    phone: "9876540003",
    coords: { lat: 12.9509, lng: 77.5848 },
  },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [riders, setRiders] = useState<Rider[]>(DEMO_RIDERS);
  const [restaurants, setRestaurants] =
    useState<Restaurant[]>(DEMO_RESTAURANTS);
  const intervalsRef = useRef<Map<string, ReturnType<typeof setInterval>>>(
    new Map(),
  );

  // Auto-confirm restaurant after 5 seconds
  const startRestaurantConfirmTimer = useCallback((orderId: string) => {
    const t = setTimeout(() => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId && o.status === "pending"
            ? { ...o, status: "restaurant_confirmed" }
            : o,
        ),
      );
    }, 5000);
    return t;
  }, []);

  // Start rider movement simulation when order is picked_up
  const startRiderMovement = useCallback((orderId: string) => {
    const interval = setInterval(() => {
      setOrders((prev) => {
        const order = prev.find((o) => o.id === orderId);
        if (!order || order.status !== "picked_up" || !order.riderCoords) {
          clearInterval(interval);
          intervalsRef.current.delete(orderId);
          return prev;
        }
        const newLat = lerp(
          order.riderCoords.lat,
          order.customerCoords.lat,
          0.08,
        );
        const newLng = lerp(
          order.riderCoords.lng,
          order.customerCoords.lng,
          0.08,
        );
        const atDest =
          Math.abs(newLat - order.customerCoords.lat) < 0.0005 &&
          Math.abs(newLng - order.customerCoords.lng) < 0.0005;
        return prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                riderCoords: { lat: newLat, lng: newLng },
                status: atDest ? "delivered" : "picked_up",
              }
            : o,
        );
      });
    }, 3000);
    intervalsRef.current.set(orderId, interval);
  }, []);

  // Cleanup intervals on unmount
  useEffect(() => {
    return () => {
      for (const interval of intervalsRef.current.values()) {
        clearInterval(interval);
      }
    };
  }, []);

  const placeOrder = useCallback(
    (params: {
      items: OrderItem[];
      total: number;
      customerPhone: string;
      restaurantName?: string;
    }) => {
      const id = `ORD${Date.now()}`;
      const restaurant =
        restaurants[Math.floor(Math.random() * restaurants.length)];
      const newOrder: Order = {
        id,
        customerPhone: params.customerPhone,
        riderPhone: null,
        restaurantName: params.restaurantName ?? restaurant.name,
        restaurantCoords: restaurant.coords,
        customerCoords: {
          lat: restaurant.coords.lat + (Math.random() - 0.5) * 0.05,
          lng: restaurant.coords.lng + (Math.random() - 0.5) * 0.05,
        },
        riderCoords: null,
        items: params.items,
        total: params.total,
        status: "pending",
        createdAt: Date.now(),
      };
      setOrders((prev) => [newOrder, ...prev]);
      startRestaurantConfirmTimer(id);
      return id;
    },
    [restaurants, startRestaurantConfirmTimer],
  );

  const acceptOrder = useCallback(
    (orderId: string, riderPhone: string) => {
      const rider = riders.find((r) => r.phone === riderPhone);
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId &&
          (o.status === "pending" || o.status === "restaurant_confirmed")
            ? {
                ...o,
                status: "rider_assigned",
                riderPhone,
                riderCoords: rider?.coords ?? null,
              }
            : o,
        ),
      );
    },
    [riders],
  );

  const markPickedUp = useCallback(
    (orderId: string) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId && o.status === "rider_assigned"
            ? { ...o, status: "picked_up" }
            : o,
        ),
      );
      startRiderMovement(orderId);
    },
    [startRiderMovement],
  );

  const markDelivered = useCallback((orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "delivered" } : o)),
    );
    const interval = intervalsRef.current.get(orderId);
    if (interval) {
      clearInterval(interval);
      intervalsRef.current.delete(orderId);
    }
  }, []);

  const rejectOrder = useCallback((orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "rejected" } : o)),
    );
  }, []);

  const addRider = useCallback((rider: Omit<Rider, "id">) => {
    setRiders((prev) => [...prev, { ...rider, id: `r${Date.now()}` }]);
  }, []);

  const addRestaurant = useCallback((restaurant: Omit<Restaurant, "id">) => {
    setRestaurants((prev) => [
      ...prev,
      { ...restaurant, id: `rest${Date.now()}` },
    ]);
  }, []);

  const toggleRiderOnline = useCallback((riderId: string) => {
    setRiders((prev) =>
      prev.map((r) => (r.id === riderId ? { ...r, isOnline: !r.isOnline } : r)),
    );
  }, []);

  const getOrderById = useCallback(
    (id: string) => orders.find((o) => o.id === id),
    [orders],
  );

  const getOrdersForRider = useCallback(
    (phone: string) => orders.filter((o) => o.riderPhone === phone),
    [orders],
  );

  const getPendingOrders = useCallback(
    () =>
      orders.filter(
        (o) => o.status === "pending" || o.status === "restaurant_confirmed",
      ),
    [orders],
  );

  return (
    <OrderContext.Provider
      value={{
        orders,
        riders,
        restaurants,
        placeOrder,
        acceptOrder,
        markPickedUp,
        markDelivered,
        rejectOrder,
        addRider,
        addRestaurant,
        toggleRiderOnline,
        getOrderById,
        getOrdersForRider,
        getPendingOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrderContext() {
  const ctx = useContext(OrderContext);
  if (!ctx)
    throw new Error("useOrderContext must be used within OrderProvider");
  return ctx;
}
