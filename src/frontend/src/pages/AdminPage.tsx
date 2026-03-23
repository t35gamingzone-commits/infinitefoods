import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Bike,
  Check,
  Flame,
  Loader2,
  LogIn,
  LogOut,
  Pencil,
  Phone,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { MenuItem } from "../backend.d";
import { LiveDeliveryMap } from "../components/LiveDeliveryMap";
import {
  type Restaurant as OrderRestaurant,
  type Rider,
  useOrderContext,
} from "../contexts/OrderContext";
import { RESTAURANTS, type Restaurant } from "../data/restaurants";
import { ALL_CATEGORIES, CATEGORY_EMOJIS } from "../data/sampleMenu";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddMenuItem,
  useDeleteMenuItem,
  useGetAllMenuItems,
  useIsAdmin,
  useUpdateMenuItem,
} from "../hooks/useQueries";

type TabType =
  | "menu"
  | "restaurants"
  | "orders"
  | "delivery"
  | "live_orders"
  | "live_map";

type ItemForm = {
  name: string;
  description: string;
  price: string;
  category: string;
  isVeg: boolean;
  isAvailable: boolean;
};

const defaultForm: ItemForm = {
  name: "",
  description: "",
  price: "",
  category: "North Indian",
  isVeg: true,
  isAvailable: true,
};

const MOCK_ORDERS = [
  {
    id: "ORD1001",
    customer: "Rahul Sharma",
    restaurant: "Punjab Grill",
    items: ["Butter Chicken", "Naan"],
    total: 480,
    status: "Delivered",
    time: "12:30 PM",
  },
  {
    id: "ORD1002",
    customer: "Priya Singh",
    restaurant: "Haldiram's",
    items: ["Samosa x3", "Chai"],
    total: 150,
    status: "On the Way",
    time: "1:05 PM",
  },
  {
    id: "ORD1003",
    customer: "Amit Kumar",
    restaurant: "Paradise Biryani",
    items: ["Chicken Biryani", "Raita"],
    total: 380,
    status: "Preparing",
    time: "1:15 PM",
  },
  {
    id: "ORD1004",
    customer: "Sneha Patel",
    restaurant: "MTR 1924",
    items: ["Masala Dosa", "Filter Coffee"],
    total: 220,
    status: "Accepted",
    time: "1:22 PM",
  },
  {
    id: "ORD1005",
    customer: "Vikram Rao",
    restaurant: "Karim's",
    items: ["Mutton Korma", "Roomali Roti"],
    total: 620,
    status: "Pending",
    time: "1:30 PM",
  },
  {
    id: "ORD1006",
    customer: "Nisha Gupta",
    restaurant: "Vaishali",
    items: ["Idli x4", "Vada x2"],
    total: 160,
    status: "Delivered",
    time: "11:45 AM",
  },
  {
    id: "ORD1007",
    customer: "Karan Malhotra",
    restaurant: "Burger King",
    items: ["Whopper", "Fries", "Pepsi"],
    total: 350,
    status: "On the Way",
    time: "1:35 PM",
  },
  {
    id: "ORD1008",
    customer: "Anita Desai",
    restaurant: "Arsalan",
    items: ["Mutton Biryani"],
    total: 420,
    status: "Preparing",
    time: "1:40 PM",
  },
];

const DELIVERY_PARTNERS = [
  {
    id: "d1",
    name: "Rahul Verma",
    phone: "+919876543210",
    city: "Delhi",
    rating: 4.8,
    status: true,
    deliveries: 245,
  },
  {
    id: "d2",
    name: "Suresh Kumar",
    phone: "+919876543211",
    city: "Mumbai",
    rating: 4.6,
    status: true,
    deliveries: 189,
  },
  {
    id: "d3",
    name: "Ravi Sharma",
    phone: "+919876543212",
    city: "Bangalore",
    rating: 4.7,
    status: false,
    deliveries: 312,
  },
  {
    id: "d4",
    name: "Arun Nair",
    phone: "+919876543213",
    city: "Chennai",
    rating: 4.5,
    status: true,
    deliveries: 156,
  },
  {
    id: "d5",
    name: "Sanjay Yadav",
    phone: "+919876543214",
    city: "Hyderabad",
    rating: 4.9,
    status: true,
    deliveries: 428,
  },
  {
    id: "d6",
    name: "Manoj Tiwari",
    phone: "+919876543215",
    city: "Delhi",
    rating: 4.4,
    status: false,
    deliveries: 98,
  },
  {
    id: "d7",
    name: "Deepak Singh",
    phone: "+919876543216",
    city: "Kolkata",
    rating: 4.7,
    status: true,
    deliveries: 203,
  },
  {
    id: "d8",
    name: "Vijay Patil",
    phone: "+919876543217",
    city: "Pune",
    rating: 4.6,
    status: false,
    deliveries: 167,
  },
];

const ORDER_STATUS_COLORS: Record<string, string> = {
  Pending: "rgba(234,179,8,0.2)",
  Accepted: "rgba(59,130,246,0.2)",
  Preparing: "rgba(249,115,22,0.2)",
  "On the Way": "rgba(168,85,247,0.2)",
  Delivered: "rgba(34,197,94,0.2)",
};
const ORDER_STATUS_TEXT: Record<string, string> = {
  Pending: "#eab308",
  Accepted: "#3b82f6",
  Preparing: "#f97316",
  "On the Way": "#a855f7",
  Delivered: "#22c55e",
};

interface AdminPageProps {
  onBack: () => void;
}

export function AdminPage({ onBack }: AdminPageProps) {
  function AddRiderForm({ onAdd }: { onAdd: (r: Omit<Rider, "id">) => void }) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [area, setArea] = useState("");
    const handleSubmit = () => {
      if (!name || !phone) return;
      onAdd({
        name,
        phone,
        area,
        isOnline: true,
        coords: {
          lat: 28.6 + Math.random() * 0.1,
          lng: 77.2 + Math.random() * 0.1,
        },
      });
      setName("");
      setPhone("");
      setArea("");
      toast.success("Rider add kar diya!");
    };
    return (
      <div
        className="rounded-xl p-4 space-y-3"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(59,130,246,0.2)",
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Rider ka naam"
          className="w-full h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.rider_name_input"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone number"
          className="w-full h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.rider_phone_input"
        />
        <input
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="Area (e.g. Connaught Place)"
          className="w-full h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.rider_area_input"
        />
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full h-10 rounded-xl text-white font-bold text-sm"
          style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
          data-ocid="admin.add_rider_button"
        >
          Add Rider
        </button>
      </div>
    );
  }

  function AddRestaurantForm({
    onAdd,
  }: { onAdd: (r: Omit<OrderRestaurant, "id">) => void }) {
    const [name, setName] = useState("");
    const [city, setCity] = useState("Delhi");
    const [cuisine, setCuisine] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const handleSubmit = () => {
      if (!name || !city) return;
      onAdd({
        name,
        city,
        cuisine,
        address,
        phone,
        coords: {
          lat: 28.6 + Math.random() * 0.2,
          lng: 77.2 + Math.random() * 0.2,
        },
      });
      setName("");
      setCuisine("");
      setAddress("");
      setPhone("");
      toast.success("Restaurant add kar diya!");
    };
    const cities = [
      "Delhi",
      "Mumbai",
      "Bangalore",
      "Hyderabad",
      "Chennai",
      "Kolkata",
      "Pune",
      "Jaipur",
    ];
    return (
      <div
        className="rounded-xl p-4 space-y-3"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(249,115,22,0.2)",
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Restaurant ka naam"
          className="w-full h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.restaurant_name_input"
        />
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full h-10 rounded-xl px-3 text-white text-sm outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.restaurant_city_select"
        >
          {cities.map((c) => (
            <option key={c} value={c} style={{ background: "#1a1a2e" }}>
              {c}
            </option>
          ))}
        </select>
        <input
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          placeholder="Cuisine type"
          className="w-full h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.restaurant_cuisine_input"
        />
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Address"
          className="w-full h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.restaurant_address_input"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone"
          className="w-full h-10 rounded-xl px-3 text-white text-sm placeholder:text-white/25 outline-none"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.restaurant_phone_input"
        />
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full h-10 rounded-xl text-white font-bold text-sm"
          style={{ background: "linear-gradient(135deg, #f97316, #ef4444)" }}
          data-ocid="admin.add_restaurant_button"
        >
          Add Restaurant
        </button>
      </div>
    );
  }

  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success" && !!identity;
  const { data: menuItems, isLoading } = useGetAllMenuItems();
  const { data: isAdmin } = useIsAdmin();

  const addMutation = useAddMenuItem();
  const updateMutation = useUpdateMenuItem();
  const deleteMutation = useDeleteMenuItem();

  const [activeTab, setActiveTab] = useState<TabType>("menu");
  const {
    orders: contextOrders,
    riders: contextRiders,
    // restaurants: contextRestaurants,
    addRider,
    addRestaurant,
  } = useOrderContext();
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState<ItemForm>(defaultForm);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(
    RESTAURANTS.slice(0, 12),
  );
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [partners, setPartners] = useState(DELIVERY_PARTNERS);

  const openAdd = () => {
    setEditingItem(null);
    setForm(defaultForm);
    setFormOpen(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditingItem(item);
    setForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      isVeg: item.isVeg,
      isAvailable: item.isAvailable,
    });
    setFormOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.category) {
      toast.error("Please fill all required fields");
      return;
    }
    const price = BigInt(Math.round(Number(form.price)));
    try {
      if (editingItem) {
        await updateMutation.mutateAsync({
          id: editingItem.id,
          item: {
            ...editingItem,
            name: form.name,
            description: form.description,
            price,
            category: form.category,
            isVeg: form.isVeg,
            isAvailable: form.isAvailable,
          },
        });
        toast.success("Item updated!");
      } else {
        await addMutation.mutateAsync({
          id: 0n,
          name: form.name,
          description: form.description,
          price,
          category: form.category,
          isVeg: form.isVeg,
          isAvailable: form.isAvailable,
        });
        toast.success("Item added!");
      }
      setFormOpen(false);
    } catch (e) {
      toast.error(`Failed: ${String(e)}`);
    }
  };

  const handleDelete = async () => {
    if (deleteId === null) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      toast.success("Item deleted!");
    } catch (e) {
      toast.error(`Failed: ${String(e)}`);
    } finally {
      setDeleteId(null);
    }
  };

  const TABS = [
    {
      id: "menu" as TabType,
      label: "Menu Items",
      icon: <ShoppingBag className="w-4 h-4" />,
    },
    {
      id: "restaurants" as TabType,
      label: "Restaurants",
      icon: <Store className="w-4 h-4" />,
    },
    {
      id: "orders" as TabType,
      label: "Orders",
      icon: <Flame className="w-4 h-4" />,
    },
    {
      id: "delivery" as TabType,
      label: "Delivery Partners",
      icon: <Bike className="w-4 h-4" />,
    },
    {
      id: "live_orders" as TabType,
      label: "Live Orders",
      icon: <Flame className="w-4 h-4" />,
    },
    {
      id: "live_map" as TabType,
      label: "Live Map",
      icon: <Bike className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <header
        className="sticky top-0 z-40"
        style={{
          background: "rgba(10,10,15,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="text-white/50 hover:text-white bg-transparent border-0 text-sm"
              data-ocid="admin.link"
            >
              ← Back
            </button>
            <div className="w-px h-5 bg-white/10" />
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg,#f97316,#ef4444)",
                }}
              >
                <Flame className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">
                InfiniteFoods{" "}
                <span className="text-white/40 font-normal">Admin</span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <span className="text-xs text-white/30 hidden sm:block">
                  {identity.getPrincipal().toString().slice(0, 12)}...
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clear}
                  className="gap-1.5 border-white/10 text-white/60 hover:text-white bg-transparent"
                  data-ocid="admin.secondary_button"
                >
                  <LogOut className="w-3.5 h-3.5" /> Logout
                </Button>
              </>
            ) : (
              <Button
                size="sm"
                onClick={() => login()}
                disabled={loginStatus === "logging-in"}
                className="gap-1.5"
                style={{
                  background: "linear-gradient(135deg,#f97316,#ef4444)",
                }}
                data-ocid="admin.primary_button"
              >
                {loginStatus === "logging-in" ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <LogIn className="w-3.5 h-3.5" />
                )}
                Login
              </Button>
            )}
          </div>
        </div>

        {/* Tabs */}
        {isLoggedIn && isAdmin && (
          <div className="max-w-6xl mx-auto px-4 flex gap-1 pb-3">
            {TABS.map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background:
                    activeTab === tab.id
                      ? "linear-gradient(135deg,#f97316,#ef4444)"
                      : "rgba(255,255,255,0.05)",
                  color:
                    activeTab === tab.id ? "#fff" : "rgba(255,255,255,0.4)",
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {!isLoggedIn ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
              style={{ background: "rgba(249,115,22,0.1)" }}
            >
              <LogIn className="w-10 h-10 text-orange-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Admin Login Required
            </h2>
            <p className="text-white/40 mb-8 max-w-sm">
              Login with Internet Identity to access the admin panel
            </p>
            <Button
              size="lg"
              onClick={() => login()}
              disabled={loginStatus === "logging-in"}
              className="gap-2 rounded-full px-8"
              style={{ background: "linear-gradient(135deg,#f97316,#ef4444)" }}
              data-ocid="admin.primary_button"
            >
              {loginStatus === "logging-in" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              Login with Internet Identity
            </Button>
          </motion.div>
        ) : !isAdmin ? (
          <div
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="admin.error_state"
          >
            <span className="text-5xl mb-4">🚫</span>
            <h2 className="text-xl font-bold text-white mb-2">Access Denied</h2>
            <p className="text-white/40">You don\'t have admin privileges.</p>
          </div>
        ) : (
          <>
            {/* MENU TAB */}
            {activeTab === "menu" && (
              <>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-2xl font-extrabold text-white">
                      Menu Management
                    </h1>
                    <p className="text-sm text-white/30 mt-0.5">
                      {menuItems?.length ?? 0} items in menu
                    </p>
                  </div>
                  <Button
                    onClick={openAdd}
                    className="gap-2 rounded-xl"
                    style={{
                      background: "linear-gradient(135deg,#f97316,#ef4444)",
                    }}
                    data-ocid="admin.open_modal_button"
                  >
                    <Plus className="w-4 h-4" /> Add Item
                  </Button>
                </div>
                {isLoading ? (
                  <div
                    className="flex justify-center py-20"
                    data-ocid="admin.loading_state"
                  >
                    <Loader2 className="w-8 h-8 animate-spin text-orange-400" />
                  </div>
                ) : (
                  <div className="space-y-2" data-ocid="admin.table">
                    {(menuItems ?? []).map((item, i) => (
                      <motion.div
                        key={item.id.toString()}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="rounded-xl p-4 flex items-center gap-4"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.07)",
                        }}
                        data-ocid={`admin.item.${i + 1}`}
                      >
                        <span className="text-3xl shrink-0">
                          {CATEGORY_EMOJIS[item.category] ?? "🍽️"}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-white">
                              {item.name}
                            </span>
                            <div
                              className={`w-3 h-3 rounded-full shrink-0 ${item.isVeg ? "bg-green-500" : "bg-red-500"}`}
                            />
                            <Badge
                              variant="secondary"
                              className="text-xs bg-white/10 text-white/50 border-0"
                            >
                              {item.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-white/30 truncate mt-0.5">
                            {item.description}
                          </p>
                        </div>
                        <span className="font-bold text-orange-400 shrink-0">
                          ₹{item.price.toString()}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => openEdit(item)}
                            className="w-8 h-8 hover:bg-orange-500/20 hover:text-orange-400 text-white/40"
                            data-ocid={`admin.edit_button.${i + 1}`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => setDeleteId(item.id)}
                            className="w-8 h-8 hover:bg-red-500/20 hover:text-red-400 text-white/40"
                            data-ocid={`admin.delete_button.${i + 1}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* RESTAURANTS TAB */}
            {activeTab === "restaurants" && (
              <>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-2xl font-extrabold text-white">
                      Restaurants
                    </h1>
                    <p className="text-sm text-white/30 mt-0.5">
                      {restaurants.length} restaurants
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {restaurants.map((r, i) => (
                    <motion.div
                      key={r.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="rounded-xl overflow-hidden"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }}
                    >
                      <img
                        src={r.image}
                        alt={r.name}
                        className="w-full h-28 object-cover"
                      />
                      <div className="p-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-white font-bold text-sm">
                              {r.name}
                            </p>
                            <p className="text-white/40 text-xs">
                              {r.city} • {r.cuisine}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setRestaurants((prev) =>
                                prev.map((x) =>
                                  x.id === r.id
                                    ? { ...x, isOpen: !x.isOpen }
                                    : x,
                                ),
                              );
                              toast.success(
                                `${r.name} ${r.isOpen ? "closed" : "opened"}`,
                              );
                            }}
                            className="text-xs px-3 py-1 rounded-full font-bold"
                            style={
                              r.isOpen
                                ? {
                                    background: "rgba(34,197,94,0.2)",
                                    color: "#22c55e",
                                  }
                                : {
                                    background: "rgba(255,255,255,0.07)",
                                    color: "rgba(255,255,255,0.4)",
                                  }
                            }
                          >
                            {r.isOpen ? "Open" : "Closed"}
                          </button>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-yellow-400 text-xs">
                            ★ {r.rating}
                          </span>
                          <span className="text-white/30 text-xs">
                            {r.deliveryTime}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setRestaurants((prev) =>
                                prev.filter((x) => x.id !== r.id),
                              );
                              toast.success("Restaurant removed");
                            }}
                            className="ml-auto text-red-400/60 hover:text-red-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {/* ORDERS TAB */}
            {activeTab === "orders" && (
              <>
                <div className="mb-6">
                  <h1 className="text-2xl font-extrabold text-white">
                    Order Management
                  </h1>
                  <p className="text-sm text-white/30 mt-0.5">
                    {orders.length} total orders today
                  </p>
                </div>
                <div className="space-y-3">
                  {orders.map((order, i) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-orange-400 font-bold text-sm">
                            #{order.id}
                          </span>
                          <span className="text-white/30 text-xs">
                            {order.time}
                          </span>
                        </div>
                        <p className="text-white font-semibold">
                          {order.customer}
                        </p>
                        <p className="text-white/40 text-xs">
                          {order.restaurant} • {order.items.join(", ")}
                        </p>
                        <p className="text-white font-bold mt-1">
                          ₹{order.total}
                        </p>
                      </div>
                      <select
                        value={order.status}
                        onChange={(e) => {
                          setOrders((prev) =>
                            prev.map((o) =>
                              o.id === order.id
                                ? { ...o, status: e.target.value }
                                : o,
                            ),
                          );
                          toast.success(
                            `Order ${order.id} updated to ${e.target.value}`,
                          );
                        }}
                        className="px-3 py-2 rounded-xl text-sm font-bold border-0 outline-none cursor-pointer"
                        style={{
                          background:
                            ORDER_STATUS_COLORS[order.status] ??
                            "rgba(255,255,255,0.05)",
                          color: ORDER_STATUS_TEXT[order.status] ?? "#fff",
                        }}
                      >
                        {[
                          "Pending",
                          "Accepted",
                          "Preparing",
                          "On the Way",
                          "Delivered",
                        ].map((s) => (
                          <option
                            key={s}
                            value={s}
                            style={{ background: "#1a1a2e", color: "#fff" }}
                          >
                            {s}
                          </option>
                        ))}
                      </select>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {/* DELIVERY PARTNERS TAB */}
            {activeTab === "delivery" && (
              <>
                <div className="mb-6">
                  <h1 className="text-2xl font-extrabold text-white">
                    Delivery Partners
                  </h1>
                  <p className="text-sm text-white/30 mt-0.5">
                    {partners.filter((p) => p.status).length} online now
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {partners.map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="rounded-xl p-4 flex items-center gap-3"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-2xl shrink-0"
                        style={{
                          background: "linear-gradient(135deg,#f97316,#ef4444)",
                        }}
                      >
                        <Bike className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-bold">{p.name}</p>
                        <p className="text-white/40 text-xs">
                          {p.city} • ★ {p.rating} • {p.deliveries} deliveries
                        </p>
                        <a
                          href={`tel:${p.phone}`}
                          className="text-green-400 text-xs flex items-center gap-1 mt-0.5"
                        >
                          <Phone className="w-3 h-3" /> {p.phone}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPartners((prev) =>
                            prev.map((x) =>
                              x.id === p.id ? { ...x, status: !x.status } : x,
                            ),
                          );
                          toast(
                            p.status
                              ? `${p.name} is now offline`
                              : `${p.name} is now online! 🟢`,
                          );
                        }}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold shrink-0"
                        style={{
                          background: p.status
                            ? "rgba(34,197,94,0.2)"
                            : "rgba(255,255,255,0.07)",
                          color: p.status ? "#22c55e" : "rgba(255,255,255,0.4)",
                          border: p.status
                            ? "1px solid rgba(34,197,94,0.3)"
                            : "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        {p.status ? "Online" : "Offline"}
                      </button>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {/* LIVE ORDERS TAB */}
            {activeTab === "live_orders" && (
              <>
                <div className="mb-6">
                  <h1 className="text-2xl font-extrabold text-white">
                    Live Orders
                  </h1>
                  <p className="text-sm text-white/30 mt-0.5">
                    {contextOrders.length} orders total
                  </p>
                </div>
                {contextOrders.length === 0 ? (
                  <div
                    className="text-center py-16"
                    data-ocid="admin.orders.empty_state"
                  >
                    <div className="text-5xl mb-3">📋</div>
                    <p className="text-white/40">Koi live order nahi abhi</p>
                    <p className="text-white/20 text-sm mt-1">
                      Customer app se order karo
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {contextOrders.map((order, i) => (
                      <div
                        key={order.id}
                        className="rounded-xl p-4"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.07)",
                        }}
                        data-ocid={`admin.live_order.${i + 1}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <span className="text-orange-400 font-bold text-sm">
                              #{order.id.slice(-6)}
                            </span>
                            <p className="text-white font-semibold">
                              {order.restaurantName}
                            </p>
                            <p className="text-white/40 text-xs">
                              {order.items.map((it) => it.name).join(", ")}
                            </p>
                          </div>
                          <span
                            className="text-xs font-bold px-2 py-1 rounded-lg"
                            style={{
                              background:
                                order.status === "pending"
                                  ? "rgba(234,179,8,0.2)"
                                  : order.status === "restaurant_confirmed"
                                    ? "rgba(59,130,246,0.2)"
                                    : order.status === "rider_assigned"
                                      ? "rgba(139,92,246,0.2)"
                                      : order.status === "picked_up"
                                        ? "rgba(249,115,22,0.2)"
                                        : order.status === "delivered"
                                          ? "rgba(34,197,94,0.2)"
                                          : "rgba(239,68,68,0.2)",
                              color:
                                order.status === "pending"
                                  ? "#eab308"
                                  : order.status === "restaurant_confirmed"
                                    ? "#3b82f6"
                                    : order.status === "rider_assigned"
                                      ? "#8b5cf6"
                                      : order.status === "picked_up"
                                        ? "#f97316"
                                        : order.status === "delivered"
                                          ? "#22c55e"
                                          : "#ef4444",
                            }}
                          >
                            {order.status.replace(/_/g, " ").toUpperCase()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-white/50 text-sm">
                            Total: ₹{order.total}
                          </span>
                          {order.riderPhone && (
                            <span className="text-white/40 text-xs">
                              Rider: {order.riderPhone}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* LIVE MAP TAB */}
            {activeTab === "live_map" && (
              <>
                <div className="mb-6">
                  <h1 className="text-2xl font-extrabold text-white">
                    Live Map
                  </h1>
                  <p className="text-sm text-white/30 mt-0.5">
                    All riders' current locations
                  </p>
                </div>
                <LiveDeliveryMap
                  allRiders={contextRiders
                    .filter((r) => r.isOnline)
                    .map((r) => ({
                      name: r.name,
                      phone: r.phone,
                      coords: r.coords,
                    }))}
                  height="350px"
                />
                <div className="mt-4 space-y-2">
                  {contextRiders.map((r, i) => (
                    <div
                      key={r.id}
                      className="flex items-center justify-between rounded-xl p-3"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }}
                      data-ocid={`admin.rider.${i + 1}`}
                    >
                      <div>
                        <p className="text-white font-semibold text-sm">
                          {r.name}
                        </p>
                        <p className="text-white/40 text-xs">
                          {r.area} • {r.phone}
                        </p>
                      </div>
                      <span
                        className="text-xs font-bold px-2 py-1 rounded-lg"
                        style={{
                          background: r.isOnline
                            ? "rgba(34,197,94,0.2)"
                            : "rgba(255,255,255,0.07)",
                          color: r.isOnline
                            ? "#22c55e"
                            : "rgba(255,255,255,0.4)",
                        }}
                      >
                        {r.isOnline ? "● Online" : "Offline"}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <h2 className="text-white font-bold mb-3">Add New Rider</h2>
                  <AddRiderForm onAdd={addRider} />
                </div>
                <div className="mt-6">
                  <h2 className="text-white font-bold mb-3">
                    Add New Restaurant
                  </h2>
                  <AddRestaurantForm onAdd={addRestaurant} />
                </div>
              </>
            )}
          </>
        )}
      </main>

      {/* Menu Item Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent
          className="max-w-lg"
          style={{
            background: "#1a1a2e",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.dialog"
        >
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingItem ? "Edit Menu Item" : "Add New Menu Item"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 space-y-1.5">
                <Label className="text-white/70">Name *</Label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="e.g. Butter Chicken"
                  className="bg-white/5 border-white/10 text-white"
                  data-ocid="admin.input"
                />
              </div>
              <div className="col-span-2 space-y-1.5">
                <Label className="text-white/70">Description</Label>
                <Textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                  placeholder="Describe the dish..."
                  rows={2}
                  className="bg-white/5 border-white/10 text-white"
                  data-ocid="admin.textarea"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/70">Price (₹) *</Label>
                <Input
                  type="number"
                  value={form.price}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, price: e.target.value }))
                  }
                  placeholder="e.g. 250"
                  className="bg-white/5 border-white/10 text-white"
                  data-ocid="admin.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/70">Category *</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setForm((p) => ({ ...p, category: v }))}
                >
                  <SelectTrigger
                    className="bg-white/5 border-white/10 text-white"
                    data-ocid="admin.select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    style={{
                      background: "#1a1a2e",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    {ALL_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat} className="text-white">
                        {CATEGORY_EMOJIS[cat]} {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="is-veg"
                  checked={form.isVeg}
                  onCheckedChange={(v) => setForm((p) => ({ ...p, isVeg: v }))}
                  data-ocid="admin.switch"
                />
                <Label
                  htmlFor="is-veg"
                  className="cursor-pointer text-white/70"
                >
                  {form.isVeg ? "🟢 Vegetarian" : "🔴 Non-Vegetarian"}
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="is-available"
                  checked={form.isAvailable}
                  onCheckedChange={(v) =>
                    setForm((p) => ({ ...p, isAvailable: v }))
                  }
                  data-ocid="admin.switch"
                />
                <Label
                  htmlFor="is-available"
                  className="cursor-pointer text-white/70"
                >
                  {form.isAvailable ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-green-500" /> Available
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <X className="w-3.5 h-3.5 text-red-400" /> Unavailable
                    </span>
                  )}
                </Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setFormOpen(false)}
              className="border-white/10 text-white/60"
              data-ocid="admin.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={addMutation.isPending || updateMutation.isPending}
              style={{ background: "linear-gradient(135deg,#f97316,#ef4444)" }}
              data-ocid="admin.submit_button"
            >
              {addMutation.isPending || updateMutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              {editingItem ? "Save Changes" : "Add Item"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(o) => !o && setDeleteId(null)}
      >
        <AlertDialogContent
          style={{
            background: "#1a1a2e",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          data-ocid="admin.dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Delete Item?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-white/50">
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="border-white/10 text-white/60"
              data-ocid="admin.cancel_button"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600"
              data-ocid="admin.confirm_button"
            >
              {deleteMutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}{" "}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
