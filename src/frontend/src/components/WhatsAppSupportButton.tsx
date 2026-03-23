import { MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export function WhatsAppSupportButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.9 }}
            className="rounded-2xl px-4 py-3 text-sm font-semibold text-white max-w-[200px] text-right"
            style={{
              background: "rgba(22,163,74,0.95)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
            }}
          >
            <p>Help chahiye?</p>
            <p className="text-white/70 text-xs font-normal mt-0.5">
              WhatsApp pe message karo
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/917834927548?text=Hi%2C%20I%20need%20help%20with%20my%20InfiniteFoods%20order"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onHoverStart={() => setShowTooltip(true)}
        onHoverEnd={() => setShowTooltip(false)}
        className="w-14 h-14 rounded-full flex items-center justify-center text-white relative"
        style={{
          background: "linear-gradient(135deg, #16a34a, #15803d)",
          boxShadow: "0 0 20px rgba(34,197,94,0.5), 0 4px 15px rgba(0,0,0,0.3)",
        }}
        data-ocid="whatsapp.support_button"
      >
        {/* Pulse ring */}
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          className="absolute inset-0 rounded-full"
          style={{ background: "rgba(34,197,94,0.4)" }}
        />
        <MessageCircle className="w-6 h-6 relative z-10" />
      </motion.a>
    </div>
  );
}
