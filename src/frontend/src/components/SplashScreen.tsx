import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 6 + 3,
  delay: Math.random() * 2,
  duration: Math.random() * 3 + 3,
}));

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"show" | "exit">("show");
  const [subtitleVisible, setSubtitleVisible] = useState(false);

  useEffect(() => {
    const subtitle = setTimeout(() => setSubtitleVisible(true), 800);
    const exitTimer = setTimeout(() => setPhase("exit"), 3000);
    const completeTimer = setTimeout(() => onComplete(), 3600);

    // Progress bar
    const interval = setInterval(() => {
      setProgress((p) => Math.min(p + 2, 100));
    }, 55);

    return () => {
      clearTimeout(subtitle);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
      clearInterval(interval);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase("exit");
    setTimeout(() => onComplete(), 600);
  };

  return (
    <AnimatePresence>
      {phase === "show" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #0a0015 0%, #0d001f 40%, #1a0035 70%, #0f0020 100%)",
          }}
        >
          {/* Animated background orbs */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.15, 0.3, 0.15],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(80,100,255,0.4) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.25, 0.1],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(192,80,255,0.35) 0%, transparent 70%)",
                filter: "blur(50px)",
              }}
            />
            <motion.div
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.08, 0.18, 0.08],
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 2,
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(243,106,31,0.12) 0%, transparent 70%)",
                filter: "blur(60px)",
              }}
            />
          </div>

          {/* Floating particles */}
          {PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                background:
                  p.id % 3 === 0
                    ? "rgba(160, 180, 255, 0.8)"
                    : p.id % 3 === 1
                      ? "rgba(243, 106, 31, 0.7)"
                      : "rgba(200, 130, 255, 0.7)",
                boxShadow:
                  p.id % 3 === 0
                    ? "0 0 8px rgba(160,180,255,0.9)"
                    : p.id % 3 === 1
                      ? "0 0 8px rgba(243,106,31,0.9)"
                      : "0 0 8px rgba(200,130,255,0.9)",
              }}
              animate={{
                y: [`${p.y}%`, `${p.y - 20}%`, `${p.y - 10}%`, `${p.y}%`],
                x: [`${p.x}%`, `${p.x + 5}%`, `${p.x - 3}%`, `${p.x}%`],
                opacity: [0.6, 0.9, 0.5, 0.6],
                scale: [1, 1.3, 0.9, 1],
              }}
              transition={{
                duration: p.duration,
                repeat: Number.POSITIVE_INFINITY,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Skip button */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            onClick={handleSkip}
            className="absolute top-6 right-6 z-10 text-sm text-white/50 hover:text-white/90 transition-colors px-3 py-1.5 rounded-full border border-white/15 hover:border-white/30 backdrop-blur-sm"
            data-ocid="splash.secondary_button"
          >
            Skip →
          </motion.button>

          {/* Main content layout — vertical: image on top, text below */}
          <div className="relative flex flex-col items-center justify-center gap-6 max-w-2xl w-full px-6 text-center">
            {/* Gojo Image */}
            <motion.div
              initial={{ opacity: 0, y: -40, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative shrink-0"
            >
              <div
                className="relative w-56 h-72 md:w-72 md:h-96 rounded-2xl overflow-hidden"
                style={{
                  boxShadow:
                    "0 0 40px rgba(100,130,255,0.5), 0 0 80px rgba(100,130,255,0.25), 0 0 0 1px rgba(160,180,255,0.2)",
                }}
              >
                <img
                  src="/assets/generated/gojo-splash.dim_1200x800.jpg"
                  alt="InfiniteFoods"
                  className="w-full h-full object-cover object-top"
                />
                {/* Overlay gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,0,21,0.7) 0%, transparent 50%)",
                  }}
                />
              </div>
              {/* Orbital ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                className="absolute -inset-4 rounded-full pointer-events-none"
                style={{
                  border: "1px dashed rgba(160,180,255,0.2)",
                }}
              />
            </motion.div>

            {/* Text content — below the image, centered */}
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="text-sm font-semibold tracking-[0.3em] uppercase mb-3 neon-text-blue opacity-80">
                  Welcome to
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-4"
                style={{
                  background:
                    "linear-gradient(135deg, #ffffff 0%, #a0b4ff 40%, #f97316 80%, #ffffff 100%)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "gradientShift 3s ease infinite",
                  textShadow: "none",
                }}
              >
                InfiniteFoods
              </motion.h1>

              {subtitleVisible && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden flex justify-center"
                >
                  <p
                    className="text-xl md:text-2xl font-medium neon-text-blue whitespace-nowrap overflow-hidden"
                    style={{
                      borderRight: "2px solid rgba(160,180,255,0.8)",
                      animation:
                        "typewriter 1.5s steps(35) forwards, blink 0.8s step-end infinite",
                      width: "0",
                    }}
                  >
                    Delicious Food Delivered in Delhi
                  </p>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="mt-6 flex items-center gap-3 justify-center"
              >
                {["🍛 North Indian", "🍜 Chinese", "🍔 Fast Food"].map(
                  (tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.6 + i * 0.15 }}
                      className="text-xs px-3 py-1 rounded-full text-white/70 border border-white/15 backdrop-blur-sm"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                      }}
                    >
                      {tag}
                    </motion.span>
                  ),
                )}
              </motion.div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-10 left-0 right-0 px-8">
            <div className="max-w-md mx-auto">
              <div className="flex justify-between text-xs text-white/30 mb-2">
                <span>Loading InfiniteFoods...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background:
                      "linear-gradient(90deg, rgba(100,130,255,0.8), rgba(243,106,31,0.9))",
                    boxShadow:
                      "0 0 10px rgba(243,106,31,0.6), 0 0 20px rgba(100,130,255,0.4)",
                    transition: "width 0.1s linear",
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
