import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function Home() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  // ===== 4 DRINKS - Tumhare products se image lega =====
  const findImg = (keyword, fallback) => {
    const found = products.find((p) => p.name.toLowerCase().includes(keyword));
    return found ? found.image : fallback;
  };

  const drinks = [
    {
      id: "mocha",
      name: "Iced Mocha",
      line2: "& Double Espresso",
      bigText: "Iced Mocha",
      desc: "Two shots of house espresso poured over fresh milk and clear ice. Silky, balanced and gently sweet.",
      price: "Rs. 650",
      bg: "#1a0f0a",
      glow: "rgba(232,160,160,0.35)",
      image: findImg("mocha", products[0]?.image),
      thumbBg: "#3a1f1a",
    },
    {
      id: "matcha",
      name: "Iced Matcha",
      line2: "& Ceremonial Green",
      bigText: "Ceremonial Matcha",
      desc: "Stone-ground ceremonial matcha whisked to a bright, creamy green and layered over milk and ice.",
      price: "Rs. 750",
      bg: "#0f1f12",
      glow: "rgba(168,195,168,0.4)",
      image: findImg("matcha", products[1]?.image),
      thumbBg: "#1e3a22",
    },
    {
      id: "latte",
      name: "Iced Latte",
      line2: "& Vanilla Bean",
      bigText: "Iced Latte",
      desc: "Smooth espresso, cold milk and a touch of vanilla. Light, creamy and perfect for slow mornings.",
      price: "Rs. 550",
      bg: "#1c130e",
      glow: "rgba(244,194,194,0.35)",
      image: findImg("latte", products[2]?.image),
      thumbBg: "#3a2a1e",
    },
    {
      id: "cappuccino",
      name: "Iced Cappuccino",
      line2: "& Cocoa Cloud",
      bigText: "Iced Cappuccino",
      desc: "Bold espresso topped with cold foamed milk and a dusting of cocoa. Rich, airy and refreshing.",
      price: "Rs. 600",
      bg: "#160e0a",
      glow: "rgba(232,160,160,0.3)",
      image: findImg("cappuccino", products[3]?.image),
      thumbBg: "#2e1c14",
    },
  ];

  // ===== AUTO CHANGE - Khud hi change hoga, click pe nahi =====
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % drinks.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const drink = drinks[current];

  const handleOrder = () => {
    const realProduct = products.find((p) =>
      p.name.toLowerCase().includes(drink.id)
    );
    if (realProduct) navigate(`/product/${realProduct.id}`);
    else navigate("/specialities");
  };

  return (
    <motion.div
      animate={{ backgroundColor: drink.bg }}
      transition={{ duration: 0.5 }}
      className="relative w-full min-h-screen overflow-hidden text-white"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Quicksand:wght@400;500;600&display=swap');
        .font-body { font-family: 'Quicksand', sans-serif; }
      `}</style>

      {/* ===== BARA SA PEECHE WALA TEXT ===== */}
      <AnimatePresence mode="wait">
        <motion.h2
          key={drink.bigText}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.13, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-[18%] sm:top-[16%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[18vw] sm:text-[11vw] font-bold leading-none pointer-events-none select-none z-0"
        >
          {drink.bigText}
        </motion.h2>
      </AnimatePresence>

      {/* ===== MAIN CONTENT ===== */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-5 sm:px-10 pt-24 sm:pt-28 pb-8 min-h-[85vh]">

        {/* LEFT - Naam + Detail + Order */}
        <div className="w-full lg:w-[32%] text-center lg:text-left order-2 lg:order-1 mt-2 lg:mt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={drink.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-[34px] sm:text-[46px] lg:text-[52px] font-semibold leading-[1.05]">
                {drink.name}<br />
                <span className="italic font-medium">{drink.line2}</span>
              </h2>
              <p className="font-body text-[13px] sm:text-sm leading-relaxed text-white/70 mt-4 max-w-[320px] mx-auto lg:mx-0">
                {drink.desc}
              </p>
              <p className="font-body text-lg font-bold text-[#f4c2c2] mt-3">{drink.price}</p>
              <button
                onClick={handleOrder}
                className="font-body mt-5 px-6 py-2.5 rounded-full border border-white/40 hover:bg-white hover:text-black transition duration-200 text-[13px] tracking-wide"
              >
                Order Now
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CENTER - BARA GLASS */}
        <div className="w-full lg:w-[36%] flex justify-center order-1 lg:order-2 relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={drink.id}
              src={drink.image}
              alt={drink.name}
              initial={{ opacity: 0, y: 60, scale: 0.9, rotate: -4 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -40, scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-[240px] sm:w-[320px] md:w-[380px] h-[380px] sm:h-[480px] md:h-[520px] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
              style={{ filter: `drop-shadow(0 0 60px ${drink.glow})` }}
            />
          </AnimatePresence>
          {/* Coffee beans floating */}
          <motion.span animate={{ y: [0, -12, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute top-10 left-4 sm:left-10 text-2xl"></motion.span>
          <motion.span animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-16 right-4 sm:right-10 text-xl"></motion.span>
        </div>

        {/* RIGHT - Slow Brewed */}
        <div className="w-full lg:w-[28%] text-center lg:text-left order-3 mt-6 lg:mt-0 hidden sm:block">
          <h3 className="text-[22px] sm:text-[26px] italic font-medium leading-tight">Slow Brewed,<br />Served Cold</h3>
          <p className="font-body text-[12px] sm:text-[13px] text-white/60 leading-relaxed mt-3 max-w-[260px] mx-auto lg:mx-0">
            Small-batch ingredients over crystal-clear ice. Refreshing, smooth and made to order.
          </p>

          {/* ===== 4 CHOTI THUMBNAILS ===== */}
          <div className="flex justify-center lg:justify-start gap-2.5 mt-6">
            {drinks.map((d, i) => (
              <div
                key={d.id}
                className={`w-[58px] h-[78px] sm:w-[64px] sm:h-[88px] rounded-[12px] overflow-hidden border-2 transition-all duration-200 ${i === current ? "border-white scale-105 shadow-lg" : "border-white/20 opacity-60"}`}
                style={{ backgroundColor: d.thumbBg }}
              >
                <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          {/* Dots */}
          <div className="flex justify-center lg:justify-start gap-2 mt-4">
            {drinks.map((_, i) => (
              <div key={i} className={`h-[4px] rounded-full transition-all duration-200 ${i === current ? "w-8 bg-white" : "w-3 bg-white/30"}`} />
            ))}
          </div>
        </div>
      </div>

      {/* ===== PHONE KE LIYE THUMBNAILS NEECHE ===== */}
      <div className="sm:hidden relative z-10 flex justify-center gap-2.5 pb-8">
        {drinks.map((d, i) => (
          <div
            key={d.id}
            className={`w-[58px] h-[78px] rounded-[12px] overflow-hidden border-2 transition-all duration-200 ${i === current ? "border-white" : "border-white/20 opacity-60"}`}
            style={{ backgroundColor: d.thumbBg }}
          >
            <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* ===== REVIEWS - FIXED DARK GLACÉ ===== */}
      <div className="relative z-10 bg-[#1a0f0a] border-t border-white/10 text-white px-5 sm:px-10 py-14">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#e8a0a0]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-5xl mx-auto text-center">
          <p className="font-body text-[11px] tracking-[0.3em] text-[#f4c2c2]">LOVED BY OUR CUSTOMERS</p>
          <h2 className="text-3xl sm:text-4xl font-semibold mt-2">Customer <span className="text-[#f4c2c2] italic">Reviews</span></h2>
          <p className="text-white/60 text-sm mt-2 font-body">What our lovely customers say about us</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 text-left">
            {[
              { name: "Sarah M.", text: "Best matcha latte in town! The ambiance is so calming and aesthetic.", rating: 5 },
              { name: "Ali K.", text: "Glacé feels like home. Cappuccino is perfection, staff is friendly.", rating: 5 },
              { name: "Emma R.", text: "Beautiful place, delicious coffee, Instagram-worthy presentation!", rating: 4 },
            ].map((r, i) => (
              <motion.div key={i} whileHover={{ y: -6 }} transition={{ duration: 0.2 }} className="bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-lg shadow-black/20">
                <div className="text-[#f4c2c2] mb-3 text-[15px]">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
                <p className="text-white/70 text-sm leading-relaxed font-body">"{r.text}"</p>
                <div className="flex items-center gap-2.5 pt-4 mt-4 border-t border-white/10">
                  <div className="w-9 h-9 rounded-full bg-[#f4c2c2] flex items-center justify-center text-black text-xs font-bold">{r.name[0]}</div>
                  <p className="text-sm font-medium font-body text-white">{r.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}