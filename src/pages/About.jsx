export default function About() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#1a0f0a] text-white">
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Quicksand:wght@400;500;600&display=swap');
        .font-heading { font-family: 'Playfair Display', serif; }
        .font-body { font-family: 'Quicksand', sans-serif; }
      `}</style>

      {/* BACKGROUND - Tumhara wala hi */}
      <img
        src="https://i.pinimg.com/736x/c5/bb/28/c5bb28efbc0cc5b13518a9efcf28bc13.jpg"
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* SHADE - Home jesi dark, taake font saaf dikhe */}
      <div className="absolute inset-0 bg-[#1a0f0a]/70"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f0a]/80 via-[#1a0f0a]/30 to-[#1a0f0a]"></div>

      {/* CONTENT */}
      <div className="relative z-10 w-full min-h-screen flex items-center justify-center px-5 sm:px-8 pt-28 pb-16">
        
        <div className="w-full max-w-2xl text-center">
          
          <p className="font-body text-[12px] tracking-[0.3em] text-[#f4c2c2] mb-3">OUR STORY</p>

          <h1 
            className="font-heading text-[42px] sm:text-6xl md:text-7xl font-semibold leading-[1.05] tracking-wide text-white"
            style={{ textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}
          >
            About{" "}
            <span className="text-[#ffb6b6] italic">Glacé</span>
          </h1>

          <div className="h-[3px] w-[90px] sm:w-[120px] bg-gradient-to-r from-[#f4c2c2] to-[#a8c3a8] mx-auto rounded-full mt-5 mb-7 shadow-lg"></div>

          <p 
            className="font-body text-[16px] sm:text-lg md:text-[19px] leading-[1.8] text-white/90 font-medium"
            style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}
          >
            <span className="text-2xl"></span> <strong>Glacé</strong> started in 2020 with a single dream — to serve the most authentic, handcrafted coffee and matcha in town. Every cup is made with love, fresh ingredients and a cozy feeling that makes you feel at home.
          </p>

          <p 
            className="font-body text-[14px] sm:text-[15px] leading-[1.7] text-white/70 mt-4"
            style={{ textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}
          >
            What began as a small corner café has blossomed into a beloved community gathering place. Slow brewed, served cold — just like our Home page.
          </p>

          {/* Choti si 3 cards - Home jesi feel */}
          <div className="grid grid-cols-3 gap-3 mt-10">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl py-4 px-2">
              <p className="font-heading text-2xl sm:text-3xl text-white">2020</p>
              <p className="font-body text-[11px] tracking-widest text-white/60 mt-1">ESTD.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl py-4 px-2">
              <p className="font-heading text-2xl sm:text-3xl text-white">100%</p>
              <p className="font-body text-[11px] tracking-widest text-white/60 mt-1">FRESH</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl py-4 px-2">
              <p className="font-heading text-2xl sm:text-3xl text-white">4.9 ★</p>
              <p className="font-body text-[11px] tracking-widest text-white/60 mt-1">LOVED</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}