import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const cards = [
    { icon: "📞", title: "Phone", value: "207-8767-452", bg: "bg-[#f4c2c2]/15" },
    { icon: "💬", title: "Whatsapp", value: "032-123-234-345", bg: "bg-[#a8c3a8]/15" },
    { icon: "✉️", title: "Email", value: "support@glace.com", bg: "bg-[#f4c2c2]/15" },
    { icon: "🏪", title: "Our Shop", value: "2443 Oak Ridge Omaha, GA 45065", bg: "bg-[#a8c3a8]/15" },
  ];

  return (
    <div className="relative min-h-screen bg-[#1a0f0a] text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Quicksand:wght@400;500;600&display=swap');
        .font-heading { font-family: 'Playfair Display', serif; }
        .font-body { font-family: 'Quicksand', sans-serif; }
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}</style>

      {/* ===== TOP BANNER - Photo jesa ===== */}
      <div className="relative pt-32 pb-10 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#e8a0a0]/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl md:text-6xl font-semibold"
          >
            Contact{" "}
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
              Us
            </span>
          </motion.h1>
          <p className="font-body text-white/60 text-[13px] sm:text-sm mt-3 max-w-[480px] mx-auto leading-relaxed">
            Slow brewed, served cold. Koi sawal hai? Order karna hai? Bas message kar do, hum jaldi reply karenge!
          </p>
        </div>

        {/* Banner Image - Photo me bread tha, yahan coffee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative z-10 max-w-6xl mx-auto mt-8 rounded-[22px] overflow-hidden border border-white/10 h-[180px] sm:h-[220px]"
        >
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&q=80"
            alt="Glacé Coffee"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0a] via-transparent to-transparent" />
          <p className="absolute bottom-4 left-5 font-heading text-xl sm:text-2xl font-semibold">Fresh • Cold • Glacé ☕</p>
        </motion.div>
      </div>

      {/* ===== MAIN - Photo jesa 2 columns ===== */}
      <div className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-10 md:gap-12">

        {/* LEFT: 4 Cards + Map */}
        <div>
          <div className="grid grid-cols-2 gap-4">
            {cards.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className={`rounded-[18px] border border-white/10 p-5 text-center ${c.bg} backdrop-blur-md`}
              >
                <div className="text-[28px] mb-2">{c.icon}</div>
                <h3 className="font-heading font-semibold text-[16px]">{c.title}</h3>
                <p className="font-body text-white/60 text-[12px] mt-1 leading-relaxed break-words">{c.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Map - Photo jesa */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 rounded-[18px] overflow-hidden border border-white/10 h-[220px] relative"
          >
            <iframe
              title="Glacé Location"
              src="https://www.google.com/maps?q=Bahawalpur&output=embed"
              className="w-full h-full grayscale-[0.3] contrast-[1.1]"
              loading="lazy"
            />
            <div className="absolute bottom-3 left-3 bg-[#1a0f0a]/90 backdrop-blur px-3 py-2 rounded-xl border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#ff4d8d] animate-pulse" />
              <span className="font-body text-[11px]">Glacé • Bahawalpur 📍</span>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: Get In Touch Form - Photo jesa */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-semibold">Get In <span className="italic text-[#f4c2c2]">Touch</span></h2>
          <p className="font-body text-white/50 text-[13px] mt-2 leading-relaxed">Apna naam or message likho, hum 24 hours ke andar reply kar denge.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4 font-body">
            <div>
              <label className="text-[13px] font-semibold">Name</label>
              <input
                name="name" value={form.name} onChange={handleChange} required
                placeholder="Your Name"
                className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 outline-none focus:border-[#f4c2c2] placeholder:text-white/30 text-[13px] transition"
              />
            </div>
            <div>
              <label className="text-[13px] font-semibold">Email</label>
              <input
                name="email" type="email" value={form.email} onChange={handleChange} required
                placeholder="example@email.com"
                className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 outline-none focus:border-[#f4c2c2] placeholder:text-white/30 text-[13px] transition"
              />
            </div>
            <div>
              <label className="text-[13px] font-semibold">Subject</label>
              <input
                name="subject" value={form.subject} onChange={handleChange}
                placeholder="Order / Feedback / Question"
                className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 outline-none focus:border-[#f4c2c2] placeholder:text-white/30 text-[13px] transition"
              />
            </div>
            <div>
              <label className="text-[13px] font-semibold">Message</label>
              <textarea
                name="message" value={form.message} onChange={handleChange} required rows={4}
                placeholder="Type here..."
                className="mt-1.5 w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/10 outline-none focus:border-[#f4c2c2] placeholder:text-white/30 text-[13px] resize-none transition"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#ff4d8d] hover:bg-[#f4c2c2] hover:text-black text-white text-[13px] font-bold tracking-wide transition shadow-lg shadow-[#ff4d8d]/20"
            >
              {sent ? "Sent! Thank you 🥰" : "Send Now"}
            </motion.button>
            {sent && <p className="text-center text-[#a8c3a8] text-[12px]">Your message has been sent! Hum jaldi reply karenge.</p>}
          </form>
        </motion.div>
      </div>

      {/* ===== FOOTER - Photo jesa ===== */}
      <div className="bg-[#2a1a12] border-t border-white/10 px-6 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 font-body">
          <div>
            <h3 className="font-heading text-2xl font-bold">Glacé <span className="text-[#f4c2c2]">☕</span></h3>
            <p className="text-white/50 text-[12px] mt-2 leading-relaxed">Slow brewed, served cold. Fresh coffee, every day.</p>
          </div>
          <div>
            <h4 className="font-semibold text-[13px] mb-3">Our Store</h4>
            <div className="space-y-2 text-[12px] text-white/60">
              <Link to="/" className="block hover:text-[#f4c2c2]">Home</Link>
              <Link to="/specialities" className="block hover:text-[#f4c2c2]">Menu</Link>
              <Link to="/contact" className="block hover:text-[#f4c2c2]">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-[13px] mb-3">Further Links</h4>
            <div className="space-y-2 text-[12px] text-white/60">
              <p className="hover:text-[#f4c2c2] cursor-pointer">Term & Condition</p>
              <p className="hover:text-[#f4c2c2] cursor-pointer">News</p>
              <p className="hover:text-[#f4c2c2] cursor-pointer">Learning</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-[13px] mb-3">Get In Touch</h4>
            <div className="space-y-2 text-[12px] text-white/60">
              <p>📍 2443 Oak Ridge Omaha, GA 45065</p>
              <p>📞 207-8767-452</p>
              <p>✉️ support@glace.com</p>
            </div>
          </div>
        </div>
        <p className="text-center text-white/30 text-[11px] mt-8">Copyright © 2026 Glacé • Powered by Glacé</p>
      </div>
    </div>
  );
}