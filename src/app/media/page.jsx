// app/media/page.jsx
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, ImageIcon, ArrowUpRight } from "lucide-react";

export default function MediaHub() {
  const [hoveredSide, setHoveredSide] = useState(null); // 'left', 'right', or null

  return (
    <main className="h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-neutral-900">
      {/* =======================
          LEFT SIDE: EVENTS
      ======================= */}
      <Link href="/media/events" className="relative flex-1 group">
        <motion.div
          className="relative h-[50vh] lg:h-full w-full overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10"
          animate={{ flex: hoveredSide === "left" ? 2 : 1 }}
          onHoverStart={() => setHoveredSide("left")}
          onHoverEnd={() => setHoveredSide(null)}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Background Image with Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop')",
            }} // Conference/Event
          />
          <div className="absolute inset-0 bg-[#0F2A44]/90 group-hover:bg-[#0F2A44]/80 transition-colors duration-500" />

          {/* Content */}
          <div className="absolute inset-0 p-12 flex flex-col justify-between z-10">
            <div className="flex justify-between items-start">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-neutral-900 transition-all duration-300">
                <Calendar size={32} />
              </div>
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <ArrowUpRight size={24} />
              </div>
            </div>

            <div>
              <motion.span
                className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-2 block"
                animate={{ x: hoveredSide === "left" ? 10 : 0 }}
              >
                Corporate News
              </motion.span>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
                Events & <br /> Press
              </h2>
              <motion.p
                className="text-gray-300 max-w-md text-lg font-light leading-relaxed"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: hoveredSide === "left" ? 1 : 0,
                  height: hoveredSide === "left" ? "auto" : 0,
                }}
              >
                Stay informed with our latest corporate announcements, AGM
                reports, and press releases.
              </motion.p>
            </div>
          </div>
        </motion.div>
      </Link>

      {/* =======================
          RIGHT SIDE: GALLERY
      ======================= */}
      <Link href="/media/gallery" className="relative flex-1 group">
        <motion.div
          className="relative h-[50vh] lg:h-full w-full overflow-hidden"
          animate={{ flex: hoveredSide === "right" ? 2 : 1 }}
          onHoverStart={() => setHoveredSide("right")}
          onHoverEnd={() => setHoveredSide(null)}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1559302995-1eb95a431a47?q=80&w=1929&auto=format&fit=crop')",
            }} // Factory/Artistic
          />
          <div className="absolute inset-0 bg-neutral-900/90 group-hover:bg-neutral-900/80 transition-colors duration-500" />

          {/* Content */}
          <div className="absolute inset-0 p-12 flex flex-col justify-between z-10">
            <div className="flex justify-between items-start">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-neutral-900 transition-all duration-300">
                <ImageIcon size={32} />
              </div>
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <ArrowUpRight size={24} />
              </div>
            </div>

            <div>
              <motion.span
                className="text-emerald-400 font-bold tracking-widest uppercase text-sm mb-2 block"
                animate={{ x: hoveredSide === "right" ? 10 : 0 }}
              >
                Visual Journey
              </motion.span>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
                Media <br /> Gallery
              </h2>
              <motion.p
                className="text-gray-300 max-w-md text-lg font-light leading-relaxed"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: hoveredSide === "right" ? 1 : 0,
                  height: hoveredSide === "right" ? "auto" : 0,
                }}
              >
                Explore the visual moments from our factories, corporate
                offices, and social initiatives.
              </motion.p>
            </div>
          </div>
        </motion.div>
      </Link>
    </main>
  );
}
