import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function Specialities() {
  const [current, setCurrent] = useState(1);
  const [size, setSize] = useState("Medium");
  const [milk, setMilk] = useState("Oat Milk");
  const [drinkType, setDrinkType] = useState("Iced");

  const next = () => setCurrent((p) => (p + 1) % products.length);
  const prev = () => setCurrent((p) => (p - 1 + products.length) % products.length);

  const getNutrition = (i) => {
    const base = [
      { cal: "180", fat: "15g", sat: "12g", trans: "0g", fatP: "23%", satP: "60%" },
      { cal: "140", fat: "6g", sat: "3g", trans: "0g", fatP: "9%", satP: "15%" },
      { cal: "120", fat: "4g", sat: "2g", trans: "0g", fatP: "6%", satP: "10%" },
      { cal: "160", fat: "8g", sat: "5g", trans: "0g", fatP: "12%", satP: "25%" },
    ];
    return base[i % base.length];
  };

  const getVisible = () => {
    const prevI = (current - 1 + products.length) % products.length;
    const nextI = (current + 1) % products.length;
    return [prevI, current, nextI];
  };

  const visible = getVisible();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#1a0f0a] text-white py-28 px-4 sm:px-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Quicksand:wght@400;500;600&display=swap');
        .font-heading { font-family: 'Playfair Display', serif; }
        .font-body { font-family: 'Quicksand', sans-serif; }
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}</style>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#e8a0a0]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-100px] right-0 w-[300px] h-[300px] bg-[#a8c3a8]/10 rounded-full blur-[100px]" />
        <div className="absolute top-[90px] right-[3%] w-[420px] h-[420px] bg-[#f4c2c2]/15 rounded-full blur-[10px] hidden lg:block" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-heading text-5xl md:text-6xl font-semibold text-white"
            >
              Our{" "}
              <span
                className="italic"
                style={{
                  background: "linear-gradient(90deg, #f4c2c2, #a8c3a8, #f4c2c2)",
                  backgroundSize: "200% 100%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  animation: "shimmer 3s infinite linear",
                }}
              >
                Menu
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-body text-white/60 mt-2 text-sm sm:text-base"
            >
              Slow Brewed, Served Cold — Click any coffee to see its details
            </motion.p>
          </div>
          <div className="md:text-right">
            <h2 className="font-heading text-2xl md:text-[28px] font-semibold leading-tight text-[#f4c2c2]">The happiest hour<br />of the year</h2>
          </div>
        </div>

        {/* ===== CAROUSEL - Card chota + Cup bahar ===== */}
        <div className="relative mt-16 sm:mt-20 flex items-center justify-center gap-3 sm:gap-5">
          <button onClick={prev} className="hidden sm:flex z-20 w-10 h-10 shrink-0 rounded-full bg-white text-black items-center justify-center hover:bg-[#f4c2c2] transition duration-200 shadow-lg">←</button>

          <div className="flex items-start justify-center gap-4 sm:gap-5 w-full max-w-[840px] pt-10">
            {visible.map((pIndex, pos) => {
              const p = products[pIndex];
              const isActive = pos === 1;
              const nut = getNutrition(pIndex);

              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: isActive ? 1 : 0.95, y: isActive ? -6 : 8, scale: isActive ? 1 : 0.92 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => !isActive && setCurrent(pIndex)}
                  // ===== TEACHER FIX: NAYA CARD COLOR =====
                  // Active = Cream #FFF8F0 (dark bg pe sab se acha lagta hai)
                  // Side = Warm Brown #241510 (theme se match)
                  className={`cursor-pointer rounded-[20px] border flex flex-col relative overflow-visible transition-colors duration-200
                    ${isActive
                      ? "w-[78%] sm:w-[32%] bg-[#FFF8F0] text-[#1a0f0a] border-[#f4c2c2] shadow-[0_20px_60px_rgba(244,194,194,0.30)] z-10"
                      : "w-[45%] sm:w-[25%] bg-[#241510] border-white/10 text-white hidden sm:flex"
                    }`}
                >
                  {isActive && (
                    <>
                      <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute top-[28%] left-2 z-20 w-7 h-7 rounded-full bg-black/20 text-white flex items-center justify-center hover:bg-black/40 transition duration-200">‹</button>
                      <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute top-[28%] right-2 z-20 w-7 h-7 rounded-full bg-black/20 text-white flex items-center justify-center hover:bg-black/40 transition duration-200">›</button>
                    </>
                  )}

                  {/* ===== CUP OOPER SE BAHAR NIKLA HUA ===== */}
                  <div className="relative flex justify-center px-4 -mt-10 sm:-mt-12 z-10">
                    <motion.img
                      animate={isActive ? { y: [0, -6, 0] } : {}}
                      transition={isActive ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : {}}
                      src={p.image}
                      alt={p.name}
                      className={`${isActive ? "w-full h-[170px] sm:h-[190px]" : "w-full h-[120px] sm:h-[135px]"} object-contain drop-shadow-[0_18px_25px_rgba(0,0,0,0.45)]`}
                    />
                    {!isActive && (
                      <div className="absolute top-0 right-2 px-2 py-1 rounded-full bg-black/50 backdrop-blur text-xs font-semibold text-[#f4c2c2] flex items-center gap-1 border border-white/10">
                        ★ {p.rating}
                      </div>
                    )}
                  </div>

                  <div className="p-4 sm:p-4 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`font-heading font-semibold leading-tight ${isActive ? "text-[18px] text-[#1a0f0a]" : "text-[16px] text-white"}`}>{p.name}</h3>
                      {isActive && <span className="text-[11px] font-body px-2 py-1 rounded-full bg-[#1a0f0a] text-white shrink-0">★ {p.rating}</span>}
                    </div>
                    <p className={`font-body text-[12px] mt-1 line-clamp-2 leading-relaxed ${isActive ? "text-[#1a0f0a]/70" : "text-white/60"}`}>{p.desc}</p>

                    {isActive ? (
                      <div className="mt-3 space-y-2 font-body">
                        <div className="flex justify-between items-center text-[12px]">
                          <span className="font-semibold">Size</span>
                          <select value={size} onChange={(e) => setSize(e.target.value)} className="bg-transparent text-right outline-none font-medium cursor-pointer">
                            <option className="text-black">Small</option>
                            <option className="text-black">Medium</option>
                            <option className="text-black">Large</option>
                          </select>
                        </div>
                        <div className="flex justify-between items-center text-[12px]">
                          <span className="font-semibold">Milk</span>
                          <select value={milk} onChange={(e) => setMilk(e.target.value)} className="bg-transparent text-right outline-none font-medium cursor-pointer">
                            <option className="text-black">Oat Milk</option>
                            <option className="text-black">Almond Milk</option>
                            <option className="text-black">Regular Milk</option>
                          </select>
                        </div>
                        <div className="flex justify-between items-center text-[12px]">
                          <span className="font-semibold">Drink</span>
                          <select value={drinkType} onChange={(e) => setDrinkType(e.target.value)} className="bg-transparent text-right outline-none font-medium cursor-pointer">
                            <option className="text-black">Iced</option>
                            <option className="text-black">Hot</option>
                            <option className="text-black">Blended</option>
                          </select>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="font-bold text-[17px] text-[#1a0f0a]">{p.price}</span>
                          <span className="text-[10px] bg-black/10 px-2 py-1 rounded-full">{size} • {drinkType}</span>
                        </div>

                        <Link to={`/product/${p.id}`} className="block text-center w-full py-2.5 rounded-full bg-[#ff4d8d] hover:bg-black text-white text-[12px] font-bold tracking-wide transition duration-200">ADD TO BASKET</Link>
                        <Link to={`/product/${p.id}`} className="block text-center text-[11px] font-medium underline underline-offset-2 text-[#1a0f0a]">View Details →</Link>
                      </div>
                    ) : (
                      <div className="mt-3 font-body text-[11px] space-y-1.5 text-white/70">
                        <div className="flex justify-between"><span>Calories</span><span className="text-white">{nut.cal}</span></div>
                        <div className="flex justify-between"><span>Total Fat {nut.fat}</span><span>{nut.fatP}</span></div>
                        <div className="flex justify-between"><span>Saturated Fat {nut.sat}</span><span>{nut.satP}</span></div>
                        <div className="flex justify-between"><span>Trans Fat {nut.trans}</span><span>-</span></div>
                        <p className="text-[#f4c2c2] font-semibold pt-1">{p.price} • Click to select →</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <button onClick={next} className="hidden sm:flex z-20 w-10 h-10 shrink-0 rounded-full bg-white text-black items-center justify-center hover:bg-[#f4c2c2] transition duration-200 shadow-lg">→</button>
        </div>

        <div className="flex sm:hidden justify-center gap-3 mt-5">
          <button onClick={prev} className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transition duration-200">←</button>
          <button onClick={next} className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transition duration-200">→</button>
        </div>
        <div className="flex justify-center gap-2 mt-5">
          {products.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`h-[4px] rounded-full transition-all duration-200 ${i === current ? "w-8 bg-[#f4c2c2]" : "w-3 bg-white/30"}`} />
          ))}
        </div>

        <p className="text-center font-body text-white/40 text-[12px] mt-6">Click any side card to make it big • Click product to see its chart & details</p>
      </div>
    </div>
  );
}