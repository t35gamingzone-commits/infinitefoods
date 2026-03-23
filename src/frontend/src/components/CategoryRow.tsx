import { motion } from "motion/react";
import { ALL_CATEGORIES, CATEGORY_EMOJIS } from "../data/sampleMenu";

interface CategoryRowProps {
  selected: string;
  onSelect: (cat: string) => void;
}

export function CategoryRow({ selected, onSelect }: CategoryRowProps) {
  const categories = ["All", ...ALL_CATEGORIES];

  return (
    <section
      className="py-5 border-b border-white/6"
      style={{
        background: "linear-gradient(180deg, #0d0015 0%, #120018 100%)",
        borderColor: "rgba(255,255,255,0.06)",
      }}
      id="categories"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
          {categories.map((cat) => {
            const isActive = selected === cat;
            const emoji = cat === "All" ? "🍽️" : CATEGORY_EMOJIS[cat];
            return (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onSelect(cat)}
                className="flex flex-col items-center gap-1.5 px-5 py-3 rounded-2xl transition-all shrink-0 cursor-pointer relative overflow-hidden"
                style={{
                  background: isActive
                    ? "linear-gradient(135deg, rgba(249,115,22,0.9), rgba(239,68,68,0.9))"
                    : "rgba(255,255,255,0.05)",
                  border: isActive
                    ? "1px solid rgba(249,115,22,0.4)"
                    : "1px solid rgba(255,255,255,0.08)",
                  boxShadow: isActive
                    ? "0 0 15px rgba(249,115,22,0.35), 0 4px 15px rgba(0,0,0,0.25)"
                    : "none",
                  backdropFilter: "blur(10px)",
                }}
                data-ocid="category.tab"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(239,68,68,0.1))",
                    }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  />
                )}
                <span className="text-2xl relative z-10">{emoji}</span>
                <span
                  className="text-xs font-semibold whitespace-nowrap relative z-10"
                  style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.6)" }}
                >
                  {cat}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
