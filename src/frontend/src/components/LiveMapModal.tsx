import { Clock, MapPin, Navigation, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { findNearestRestaurant } from "../data/delhiRestaurants";
import type { DelhiRestaurant } from "../data/delhiRestaurants";

interface LiveMapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DELHI_CENTER = { lat: 28.6139, lng: 77.209 };

export function LiveMapModal({ isOpen, onClose }: LiveMapModalProps) {
  const [nearest, setNearest] = useState<
    (DelhiRestaurant & { distance: number }) | null
  >(null);
  const [userCoords, setUserCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locationStatus, setLocationStatus] = useState<
    "loading" | "success" | "fallback"
  >("loading");

  useEffect(() => {
    if (!isOpen) return;
    setLocationStatus("loading");
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          setUserCoords(coords);
          setNearest(findNearestRestaurant(coords.lat, coords.lng));
          setLocationStatus("success");
        },
        () => {
          setUserCoords(DELHI_CENTER);
          setNearest(findNearestRestaurant(DELHI_CENTER.lat, DELHI_CENTER.lng));
          setLocationStatus("fallback");
        },
        { timeout: 8000 },
      );
    } else {
      setUserCoords(DELHI_CENTER);
      setNearest(findNearestRestaurant(DELHI_CENTER.lat, DELHI_CENTER.lng));
      setLocationStatus("fallback");
    }
  }, [isOpen]);

  const estimatedMinutes = nearest ? Math.round(nearest.distance * 2 + 10) : 30;
  const deliveryRange = `${estimatedMinutes}-${estimatedMinutes + 10} min`;

  const mapLat = nearest
    ? (nearest.lat + (userCoords?.lat ?? DELHI_CENTER.lat)) / 2
    : DELHI_CENTER.lat;
  const mapLng = nearest
    ? (nearest.lng + (userCoords?.lng ?? DELHI_CENTER.lng)) / 2
    : DELHI_CENTER.lng;

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${mapLng - 0.08}%2C${mapLat - 0.06}%2C${mapLng + 0.08}%2C${mapLat + 0.06}&layer=mapnik&marker=${nearest?.lat ?? mapLat}%2C${nearest?.lng ?? mapLng}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
            style={{
              background: "rgba(0,0,0,0.85)",
              backdropFilter: "blur(8px)",
            }}
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 22, stiffness: 300 }}
            className="relative rounded-3xl w-full max-w-lg overflow-hidden"
            style={{
              background: "linear-gradient(160deg, #0f0a1a 0%, #0a0f0a 100%)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow:
                "0 0 60px rgba(249,115,22,0.2), 0 30px 80px rgba(0,0,0,0.6)",
            }}
            data-ocid="map.dialog"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-2.5 h-2.5 rounded-full bg-green-400"
                  style={{
                    boxShadow: "0 0 8px rgba(74,222,128,0.9)",
                    animation: "pulse 1.5s ease-in-out infinite",
                  }}
                />
                <h2 className="font-display font-bold text-white text-lg">
                  Track Order Live
                </h2>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.1, rotate: 90 }}
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "rgba(255,255,255,0.6)",
                }}
                data-ocid="map.close_button"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Map */}
            <div className="relative" style={{ height: "320px" }}>
              {locationStatus === "loading" ? (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                  style={{ background: "rgba(15,10,26,0.95)" }}
                  data-ocid="map.loading_state"
                >
                  <Navigation className="w-8 h-8 text-orange-400 animate-spin" />
                  <p className="text-white/60 text-sm">
                    Finding your location...
                  </p>
                </div>
              ) : (
                <>
                  {locationStatus === "fallback" && (
                    <div
                      className="absolute top-2 left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-full text-xs text-yellow-300"
                      style={{
                        background: "rgba(234,179,8,0.2)",
                        border: "1px solid rgba(234,179,8,0.3)",
                      }}
                    >
                      📍 Using Delhi center (location access denied)
                    </div>
                  )}
                  <iframe
                    title="Live Map"
                    src={mapSrc}
                    style={{ width: "100%", height: "320px", border: "none" }}
                    allowFullScreen
                  />
                </>
              )}
            </div>

            {/* Restaurant info */}
            {nearest && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{nearest.imageEmoji}</span>
                      <div>
                        <h3 className="font-bold text-white text-base">
                          {nearest.name}
                        </h3>
                        <div className="flex items-center gap-1 text-white/50 text-xs">
                          <MapPin className="w-3 h-3" />
                          <span>{nearest.area}</span>
                          <span className="text-white/30">•</span>
                          <span>{nearest.distance.toFixed(1)} km away</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1.5 text-sm">
                        <Clock className="w-4 h-4 text-orange-400" />
                        <span className="text-orange-300 font-semibold">
                          {deliveryRange}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm">
                        <span className="text-yellow-400">⭐</span>
                        <span className="text-white/70">{nearest.rating}</span>
                      </div>
                    </div>
                  </div>
                  <motion.a
                    href={`tel:${nearest.phone}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-white text-sm"
                    style={{
                      background: "linear-gradient(135deg, #16a34a, #15803d)",
                      boxShadow: "0 0 15px rgba(34,197,94,0.4)",
                    }}
                    data-ocid="map.primary_button"
                  >
                    <Phone className="w-4 h-4" />
                    Call
                  </motion.a>
                </div>

                <div
                  className="mt-3 pt-3"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <p className="text-white/40 text-xs mb-1.5">
                    Menu Highlights
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {nearest.menuHighlights.map((dish) => (
                      <span
                        key={dish}
                        className="px-2.5 py-1 rounded-full text-xs font-medium text-orange-300"
                        style={{
                          background: "rgba(249,115,22,0.12)",
                          border: "1px solid rgba(249,115,22,0.2)",
                        }}
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
