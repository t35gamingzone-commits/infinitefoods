import { useEffect, useMemo, useRef, useState } from "react";

interface Coords {
  lat: number;
  lng: number;
}

interface LiveDeliveryMapProps {
  restaurantCoords?: Coords;
  customerCoords?: Coords;
  riderCoords?: Coords | null;
  showRestaurant?: boolean;
  showCustomer?: boolean;
  showRider?: boolean;
  height?: string;
  allRiders?: Array<{ name: string; phone: string; coords: Coords }>;
}

function projectToCanvas(
  coord: Coords,
  bounds: { minLat: number; maxLat: number; minLng: number; maxLng: number },
  width: number,
  height: number,
  padding: number,
) {
  const usableW = width - padding * 2;
  const usableH = height - padding * 2;
  const latRange = bounds.maxLat - bounds.minLat || 0.01;
  const lngRange = bounds.maxLng - bounds.minLng || 0.01;
  const x = padding + ((coord.lng - bounds.minLng) / lngRange) * usableW;
  const y = padding + (1 - (coord.lat - bounds.minLat) / latRange) * usableH;
  return { x, y };
}

export function LiveDeliveryMap({
  restaurantCoords,
  customerCoords,
  riderCoords,
  showRestaurant = true,
  showCustomer = true,
  showRider = true,
  height = "220px",
  allRiders,
}: LiveDeliveryMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dims, setDims] = useState({ w: 400, h: 220 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      setDims({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    ro.observe(containerRef.current);
    setDims({
      w: containerRef.current.clientWidth,
      h: containerRef.current.clientHeight,
    });
    return () => ro.disconnect();
  }, []);

  const bounds = useMemo(() => {
    const allCoords: Coords[] = [];
    if (restaurantCoords) allCoords.push(restaurantCoords);
    if (customerCoords) allCoords.push(customerCoords);
    if (riderCoords) allCoords.push(riderCoords);
    if (allRiders) {
      for (const r of allRiders) allCoords.push(r.coords);
    }
    if (allCoords.length === 0)
      return { minLat: 28.5, maxLat: 28.7, minLng: 77.1, maxLng: 77.3 };
    const lats = allCoords.map((c) => c.lat);
    const lngs = allCoords.map((c) => c.lng);
    const pad = 0.01;
    return {
      minLat: Math.min(...lats) - pad,
      maxLat: Math.max(...lats) + pad,
      minLng: Math.min(...lngs) - pad,
      maxLng: Math.max(...lngs) + pad,
    };
  }, [restaurantCoords, customerCoords, riderCoords, allRiders]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { w, h } = dims;
    const padding = 40;

    canvas.width = w;
    canvas.height = h;

    // Background
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    const gridCols = 8;
    const gridRows = 6;
    for (let i = 0; i <= gridCols; i++) {
      const x = (w / gridCols) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let j = 0; j <= gridRows; j++) {
      const y = (h / gridRows) * j;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const proj = (c: Coords) => projectToCanvas(c, bounds, w, h, padding);

    // Dotted line from rider to customer
    if (riderCoords && customerCoords && showRider && showCustomer) {
      const r = proj(riderCoords);
      const c = proj(customerCoords);
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = "rgba(59,130,246,0.5)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(c.x, c.y);
      ctx.stroke();
      ctx.restore();
    }

    // Line from restaurant to customer
    if (restaurantCoords && customerCoords && showRestaurant && showCustomer) {
      const r = proj(restaurantCoords);
      const c = proj(customerCoords);
      ctx.save();
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = "rgba(249,115,22,0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(c.x, c.y);
      ctx.stroke();
      ctx.restore();
    }

    // Restaurant pin (orange)
    if (restaurantCoords && showRestaurant) {
      const { x, y } = proj(restaurantCoords);
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(249,115,22,0.25)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#f97316";
      ctx.fill();
      ctx.font = "13px sans-serif";
      ctx.fillText("🍽️", x - 7, y - 10);
    }

    // Customer pin (green)
    if (customerCoords && showCustomer) {
      const { x, y } = proj(customerCoords);
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(34,197,94,0.25)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#22c55e";
      ctx.fill();
      ctx.font = "13px sans-serif";
      ctx.fillText("🏠", x - 7, y - 10);
    }

    // Rider pin (blue pulsing)
    if (riderCoords && showRider) {
      const { x, y } = proj(riderCoords);
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(59,130,246,0.15)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(59,130,246,0.3)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#3b82f6";
      ctx.fill();
      ctx.font = "13px sans-serif";
      ctx.fillText("🛵", x - 7, y - 10);
    }

    // All riders mode
    if (allRiders) {
      for (const rider of allRiders) {
        const { x, y } = proj(rider.coords);
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#3b82f6";
        ctx.fill();
        ctx.font = "10px sans-serif";
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.fillText(rider.name.split(" ")[0], x + 8, y + 4);
      }
    }
  }, [
    dims,
    bounds,
    restaurantCoords,
    customerCoords,
    riderCoords,
    showRestaurant,
    showCustomer,
    showRider,
    allRiders,
  ]);

  const hasAnyData =
    restaurantCoords ||
    customerCoords ||
    riderCoords ||
    (allRiders && allRiders.length > 0);

  return (
    <div
      ref={containerRef}
      style={{
        height,
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
        background: "#0f172a",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: "block", width: "100%", height: "100%" }}
      />

      {!hasAnyData && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 32 }}>🗺️</span>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13 }}>
            Map loading...
          </p>
        </div>
      )}

      {/* Legend */}
      <div
        style={{
          position: "absolute",
          bottom: 10,
          right: 10,
          display: "flex",
          gap: 10,
          padding: "6px 10px",
          borderRadius: 10,
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(8px)",
          fontSize: 11,
          color: "rgba(255,255,255,0.6)",
        }}
      >
        {showRestaurant && restaurantCoords && <span>🍽️ Restaurant</span>}
        {showCustomer && customerCoords && <span>🏠 Customer</span>}
        {(showRider && riderCoords) || allRiders ? <span>🛵 Rider</span> : null}
      </div>
    </div>
  );
}
