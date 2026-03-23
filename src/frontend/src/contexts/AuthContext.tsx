import { createContext, useCallback, useContext, useState } from "react";

interface AuthContextType {
  phone: string | null;
  isLoggedIn: boolean;
  location: string;
  login: (phone: string) => void;
  logout: () => void;
  setLocation: (city: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const INDIAN_CITIES: {
  lat: [number, number];
  lng: [number, number];
  city: string;
}[] = [
  { lat: [28.4, 28.9], lng: [76.8, 77.5], city: "Delhi" },
  { lat: [18.8, 19.3], lng: [72.7, 73.1], city: "Mumbai" },
  { lat: [12.8, 13.2], lng: [77.4, 77.8], city: "Bangalore" },
  { lat: [17.2, 17.6], lng: [78.3, 78.6], city: "Hyderabad" },
  { lat: [12.9, 13.3], lng: [80.1, 80.4], city: "Chennai" },
  { lat: [22.4, 22.7], lng: [88.2, 88.5], city: "Kolkata" },
  { lat: [18.4, 18.7], lng: [73.7, 74.0], city: "Pune" },
  { lat: [23.0, 23.1], lng: [72.5, 72.7], city: "Ahmedabad" },
  { lat: [26.8, 27.0], lng: [75.7, 75.9], city: "Jaipur" },
  { lat: [30.6, 31.0], lng: [76.6, 77.0], city: "Chandigarh" },
];

export function detectCityFromCoords(lat: number, lng: number): string {
  for (const c of INDIAN_CITIES) {
    if (
      lat >= c.lat[0] &&
      lat <= c.lat[1] &&
      lng >= c.lng[0] &&
      lng <= c.lng[1]
    ) {
      return c.city;
    }
  }
  return "India";
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [phone, setPhone] = useState<string | null>(null);
  const [location, setLocationState] = useState("Delhi");

  const login = useCallback((ph: string) => {
    setPhone(ph);
  }, []);

  const logout = useCallback(() => {
    setPhone(null);
  }, []);

  const setLocation = useCallback((city: string) => {
    setLocationState(city);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        phone,
        isLoggedIn: phone !== null,
        location,
        login,
        logout,
        setLocation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
