import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

const HERO_EMOJIS = [
  "🍛",
  "🍜",
  "🍔",
  "🥘",
  "🍕",
  "🥟",
  "🍮",
  "🥤",
  "🍱",
  "🧆",
];

const STATS = [
  { value: "2000+", label: "Dishes", icon: "🍽️" },
  { value: "30 min", label: "Delivery", icon: "⚡" },
  { value: "5000+", label: "Happy Customers", icon: "❤️" },
];

interface HeroSectionProps {
  onOrderNow: () => void;
}

export function HeroSection({ onOrderNow }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Star-field background particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrameId: number;
    const stars = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      r: Math.random() * 1.5,
      speed: Math.random() * 0.3 + 0.05,
      opacity: Math.random() * 0.5 + 0.1,
    }));

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 210, 255, ${s.opacity})`;
        ctx.fill();
        s.y -= s.speed;
        if (s.y < -2) {
          s.y = canvas.height + 2;
          s.x = Math.random() * canvas.width;
        }
      }
      animFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      className="relative min-h-[480px] md:min-h-[580px] flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #0a0008 0%, #160020 30%, #0d0015 60%, #1a0a00 100%)",
      }}
    >
      {/* Star canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.6 }}
      />

      {/* Cosmic glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(243,106,31,0.18) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        <div
          className="absolute bottom-[-20%] left-[10%] w-[400px] h-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(120,80,255,0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Floating emojis */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {HERO_EMOJIS.map((emoji, i) => (
          <motion.span
            key={emoji}
            className="absolute text-3xl md:text-5xl"
            style={{
              top: `${8 + ((i * 13) % 78)}%`,
              left: `${3 + ((i * 17) % 92)}%`,
              filter: "blur(0.5px)",
            }}
            animate={{
              y: [0, -18, -8, 0],
              rotate: [0, 5, -3, 0],
              opacity: [0.12, 0.2, 0.12],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      {/* Main content */}
      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
            style={{
              background: "rgba(243,106,31,0.15)",
              border: "1px solid rgba(243,106,31,0.3)",
              color: "#ffb380",
              boxShadow: "0 0 20px rgba(243,106,31,0.15)",
            }}
          >
            <motion.span
              animate={{ rotate: [0, 15, -5, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
            >
              🔥
            </motion.span>
            <span>Delhi's Favourite Food Delivery</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-white leading-tight mb-5"
          >
            Hungry? <span className="text-gradient-fire">Your next meal</span>
            <br />
            <span
              style={{
                textShadow:
                  "0 0 30px rgba(255,150,80,0.3), 0 0 60px rgba(255,100,50,0.15)",
              }}
            >
              is one tap away
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/60 text-lg md:text-xl mb-10 leading-relaxed max-w-xl"
          >
            Order from Delhi's finest restaurants. Fresh, fiery, and delivered
            hot to your doorstep.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4 items-center mb-12"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOrderNow}
              className="relative flex items-center gap-2.5 px-8 py-4 rounded-full text-white font-bold text-base overflow-hidden shimmer-btn"
              style={{
                background: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
                boxShadow:
                  "0 0 25px rgba(249,115,22,0.45), 0 8px 30px rgba(0,0,0,0.3)",
              }}
              data-ocid="hero.primary_button"
            >
              <span>Order Now</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04, borderColor: "rgba(249,115,22,0.6)" }}
              whileTap={{ scale: 0.96 }}
              onClick={onOrderNow}
              className="flex items-center gap-2 px-6 py-4 rounded-full text-white/80 font-medium text-base"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(10px)",
              }}
            >
              <span>View Menu</span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-6"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="flex items-center gap-3 px-4 py-3 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <span className="text-2xl">{stat.icon}</span>
                <div>
                  <div className="text-white font-extrabold text-lg leading-none text-gradient-fire">
                    {stat.value}
                  </div>
                  <div className="text-white/50 text-xs mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
