import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-[#1a0f0a] flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-semibold mb-4">Product Not Found</h1>
          <Link to="/specialities" className="text-[#f4c2c2] hover:underline">← Back to Menu</Link>
        </div>
      </div>
    );
  }

  // ===== Data =====
  const totalCups = product.sales.reduce((s, x) => s + x.cups, 0);
  const maxCups = Math.max(...products.map((p) => p.sales.reduce((s, x) => s + x.cups, 0)));
  const popularity = Math.round((totalCups / maxCups) * 100);
  const ratingP = Math.round((product.rating / 5) * 100);
  const growth = Math.round(((product.sales[product.sales.length - 1].cups - product.sales[0].cups) / product.sales[0].cups) * 100);

  const caloriesData = [{ cal: 180 }, { cal: 140 }, { cal: 120 }, { cal: 160 }];
  const calInfo = caloriesData[(product.id - 1) % caloriesData.length];

  const strengthData = [
    { label: "Strength", value: 80 },
    { label: "Sweetness", value: 60 },
    { label: "Creaminess", value: 90 },
  ];

  const highlights = [
    { value: `${totalCups}+`, label: "Cups Sold" },
    { value: `${product.rating} / 5`, label: "Customer Rating" },
    { value: `${calInfo.cal} Cal`, label: "Per Serving" },
    { value: `+${growth}%`, label: "Growth This Year" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#1a0f0a] text-white py-28 px-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Quicksand:wght@400;500;600&display=swap');
        .font-heading { font-family: 'Playfair Display', serif; }
        .font-body { font-family: 'Quicksand', sans-serif; }
      `}</style>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[500px] h-[280px] bg-[#e8a0a0]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#a8c3a8]/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
          <Link to="/specialities" className="text-[#f4c2c2] hover:text-white hover:underline mb-8 inline-flex items-center gap-2 font-body font-medium text-[14px]">
            ← Back to Menu
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-10 shadow-xl shadow-black/30 overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-10 items-start">

            {/* ===== LEFT - PRODUCT IMAGE - 360° ONCE ===== */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative flex items-center justify-center pt-4"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#e8a0a0]/20 to-[#a8c3a8]/20 rounded-full blur-3xl" />
              <img src={product.image} alt={product.name} className="relative w-full max-w-xs h-80 object-contain drop-shadow-[0_15px_40px_rgba(0,0,0,0.5)]" />
            </motion.div>

            {/* ===== RIGHT - PROFESSIONAL DETAILS IN ENGLISH ===== */}
            <div>
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.8 }}>
                <span className="font-body text-[11px] tracking-[0.25em] text-[#f4c2c2] uppercase">Glacé Signature</span>
                <h1 className="font-heading text-4xl md:text-5xl font-semibold mt-2">{product.name}</h1>
                <p className="font-body text-white/60 mt-4 leading-relaxed text-[14px]">{product.desc}</p>
              </motion.div>

              {/* Price + Rating */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.9 }} className="mt-6 flex flex-wrap items-center gap-4">
                <span className="font-body text-3xl font-bold text-[#f4c2c2]">{product.price}</span>
                <span className="font-body text-[12px] px-3 py-1.5 rounded-full bg-white/10 border border-white/10">★ {product.rating} / 5 • {ratingP}% Loved It</span>
              </motion.div>

              {/* Highlights - No Table */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1 }} className="grid grid-cols-2 gap-3 mt-6">
                {highlights.map((h) => (
                  <div key={h.label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="font-heading text-[20px] font-bold">{h.value}</p>
                    <p className="font-body text-[11px] tracking-widest text-white/50 uppercase mt-1">{h.label}</p>
                  </div>
                ))}
              </motion.div>

              {/* Ingredients */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1.1 }} className="mt-6">
                <h3 className="font-heading font-semibold mb-3">Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing, i) => (
                    <span key={i} className="font-body px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-[13px] border border-white/15">{ing}</span>
                  ))}
                </div>
              </motion.div>

              {/* Strength */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1.2 }} className="mt-6 space-y-3">
                <h3 className="font-heading font-semibold">Taste Profile</h3>
                {strengthData.map((s, i) => (
                  <div key={s.label}>
                    <div className="flex justify-between font-body text-[12px] mb-1">
                      <span className="text-white/70">{s.label}</span>
                      <span className="font-bold">{s.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${s.value}%` }} transition={{ duration: 0.5, delay: 1.3 + i * 0.1 }} className="h-full rounded-full bg-[#f4c2c2]" />
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Nutrition Line - Simple, No Table */}
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1.3 }} className="font-body text-[12px] text-white/50 mt-6">
                Nutrition: {calInfo.cal} Calories per serving • {popularity}% Popularity • Best Seller
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1.4 }} className="mt-8 flex flex-wrap gap-3">
                {/* ===== ADD TO BASKET - AB CONTACT PAGE PE JAYEGA ===== */}
                <motion.button
                  onClick={() => navigate("/contact")}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="font-body px-8 py-3.5 bg-white hover:bg-[#f4c2c2] text-black font-semibold rounded-full shadow-lg text-[14px] cursor-pointer"
                >
                  Add to Basket →
                </motion.button>
                <Link to="/specialities" className="font-body px-8 py-3.5 border border-white/20 hover:border-white/50 text-white font-medium rounded-full transition duration-200 text-[14px]">
                  See More
                </Link>
              </motion.div>
            </div>
          </div>

          {/* ===== BOTTOM - PROFESSIONAL SECTION - NO TABLE ===== */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1.4 }} className="mt-14 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
              <h3 className="font-heading text-lg font-bold">Why Customers Love It</h3>
              <p className="font-body text-[13px] text-white/60 leading-relaxed mt-2">
                Crafted with fresh, small-batch ingredients and served over crystal-clear ice. Balanced, smooth and made to order — the perfect choice for slow mornings and busy afternoons.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
              <h3 className="font-heading text-lg font-bold">Our Promise</h3>
              <p className="font-body text-[13px] text-white/60 leading-relaxed mt-2">
                Fresh ingredients. Consistent quality. No compromise. Every cup is prepared with care to deliver the same premium Glacé experience, every single time.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}