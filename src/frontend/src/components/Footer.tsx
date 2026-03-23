import { Flame } from "lucide-react";
import { motion } from "motion/react";

const WHATSAPP_LINK = "https://wa.me/917834927548";
const WHATSAPP_NUMBER = "7834927548";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="text-white mt-auto relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0d0015 0%, #08000d 60%, #0a0008 100%)",
      }}
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/4 w-96 h-48"
          style={{
            background:
              "radial-gradient(ellipse, rgba(243,106,31,0.08) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute top-0 right-1/3 w-72 h-40"
          style={{
            background:
              "radial-gradient(ellipse, rgba(120,80,255,0.07) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      <div
        className="relative max-w-7xl mx-auto px-4 pt-14 pb-8"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #f97316, #ef4444)",
                  boxShadow: "0 0 15px rgba(249,115,22,0.4)",
                }}
              >
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span
                className="font-display font-extrabold text-xl"
                style={{
                  background:
                    "linear-gradient(135deg, #ffffff, #ffb380, #f97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                InfiniteFoods 🔥
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Delhi's premium food delivery platform. Fresh meals from your
              favourite restaurants, delivered hot to your doorstep.
            </p>
            <div className="flex gap-3 mt-5">
              {["🍛", "🍜", "🍔", "🥘"].map((e, i) => (
                <motion.span
                  key={e}
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 2,
                    delay: i * 0.3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="text-xl"
                >
                  {e}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-4 text-white/70 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Menu", href: "#menu" },
                { label: "Categories", href: "#categories" },
                { label: "About Us", href: "#" },
                { label: "Privacy Policy", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: "#f97316" }}
                    className="text-white/40 hover:text-orange-400 transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white/70 text-sm uppercase tracking-wider">
              Contact & Orders
            </h4>
            <motion.a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-3 rounded-2xl p-4 mb-4"
              style={{
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.25)",
                boxShadow: "0 0 20px rgba(34,197,94,0.1)",
              }}
            >
              <span className="text-2xl">💬</span>
              <div>
                <div
                  className="font-extrabold text-lg"
                  style={{
                    color: "#4ade80",
                    textShadow: "0 0 15px rgba(74,222,128,0.5)",
                  }}
                >
                  {WHATSAPP_NUMBER}
                </div>
                <div className="text-green-400/60 text-xs">
                  WhatsApp for orders
                </div>
              </div>
            </motion.a>
            <p className="text-white/30 text-xs">
              📍 Serving all areas of Delhi NCR
            </p>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "24px",
          }}
        >
          <span className="text-white/25">
            © {year} InfiniteFoods. All rights reserved.
          </span>
          <span className="text-white/25">
            Built with ❤️ using{" "}
            <a
              href={caffeineLink}
              className="hover:text-orange-400 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
