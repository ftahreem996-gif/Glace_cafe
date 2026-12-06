import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative bg-[#1a0f0a] text-white py-10 px-6 overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Quicksand:wght@400;500;600&display=swap');
        .font-heading { font-family: 'Playfair Display', serif; }
        .font-body { font-family: 'Quicksand', sans-serif; }
      `}</style>

      {/* Soft glow - Home jesa */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[200px] bg-[#e8a0a0]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[200px] h-[150px] bg-[#a8c3a8]/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Brand - Home jesa */}
        <Link to="/" className="font-heading text-3xl font-semibold inline-block tracking-wide">
          Glacé
        </Link>

        {/* Tagline */}
        <p className="font-body text-[13px] text-white/60 mt-2">
          Slow Brewed, Served Cold. Handcrafted coffee & matcha, brewed with love.
        </p>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-5 font-body text-[13px] tracking-widest text-white/70">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <Link to="/specialities" className="hover:text-white transition">Menu</Link>
          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link to="/contact" className="hover:text-white transition">Contact</Link>
        </div>

        {/* Contact row */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 mt-4 font-body text-xs text-white/50">
          <span>📍 123 Blossom Street, NY</span>
          <span>📞 +1 (555) 123-4567</span>
          <span>✉️ hello@blossombrew.com</span>
        </div>

        {/* Divider - Home jesa gradient */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-6" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 font-body text-xs text-white/50">
          <p>© 2026 Glacé. All rights reserved.</p>
          <span className="hidden sm:inline">·</span>
          <p>Made with <span className="text-[#e8a0a0]">🌸</span> & ☕</p>
        </div>
      </div>
    </footer>
  );
}