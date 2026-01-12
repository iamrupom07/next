// app/brands/page.jsx
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Wheat, Factory, ArrowUpRight, ShoppingBag, Truck } from "lucide-react";

export default function BrandsPage() {
  const [hoveredSide, setHoveredSide] = useState(null); // 'left', 'right', or null

  return (
    <main className="h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-neutral-900">
      {/* =======================
          LEFT SIDE: CONSUMER BRANDS (Food)
      ======================= */}
      <Link href="/products" className="relative flex-1 group">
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
                "url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop')",
            }} // Cooking/Oil/Food concept
          />
          {/* Amber/Gold Tint for Food */}
          <div className="absolute inset-0 bg-neutral-900/80 group-hover:bg-amber-950/80 transition-colors duration-500" />

          {/* Content */}
          <div className="absolute inset-0 p-12 flex flex-col justify-between z-10">
            <div className="flex justify-between items-start">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-amber-700 transition-all duration-300">
                <Wheat size={32} />
              </div>
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <ArrowUpRight size={24} />
              </div>
            </div>

            <div>
              <motion.span
                className="text-amber-400 font-bold tracking-widest uppercase text-sm mb-2 block"
                animate={{ x: hoveredSide === "left" ? 10 : 0 }}
              >
                Food & Beverage
              </motion.span>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
                Consumer <br /> Goods
              </h2>
              <motion.p
                className="text-gray-300 max-w-md text-lg font-light leading-relaxed"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: hoveredSide === "left" ? 1 : 0,
                  height: hoveredSide === "left" ? "auto" : 0,
                }}
              >
                Discover our premium range of Swarna Rice Bran Oil, Joda Kobutor
                Rice, and other essential household products.
              </motion.p>

              {/* Brand Tags (Visible on Hover) */}
              <motion.div
                className="flex gap-2 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredSide === "left" ? 1 : 0 }}
              >
                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded text-amber-200">
                  SWARNA Oil
                </span>
                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded text-amber-200">
                  Joda Kobutor
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Link>

      {/* =======================
          RIGHT SIDE: INDUSTRIAL (B2B)
      ======================= */}
      <Link href="/companies" className="relative flex-1 group">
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
                "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop')",
            }} // Warehouse/Logistics/Paper
          />
          {/* Blue/Slate Tint for Industrial */}
          <div className="absolute inset-0 bg-neutral-900/80 group-hover:bg-[#0F2A44]/90 transition-colors duration-500" />

          {/* Content */}
          <div className="absolute inset-0 p-12 flex flex-col justify-between z-10">
            <div className="flex justify-between items-start">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-blue-900 transition-all duration-300">
                <Factory size={32} />
              </div>
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <ArrowUpRight size={24} />
              </div>
            </div>

            <div>
              <motion.span
                className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-2 block"
                animate={{ x: hoveredSide === "right" ? 10 : 0 }}
              >
                B2B & Manufacturing
              </motion.span>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
                Industrial <br /> Solutions
              </h2>
              <motion.p
                className="text-gray-300 max-w-md text-lg font-light leading-relaxed"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: hoveredSide === "right" ? 1 : 0,
                  height: hoveredSide === "right" ? "auto" : 0,
                }}
              >
                Sustainable packaging solutions and global commodity trading
                partnerships that drive business growth.
              </motion.p>

              {/* Brand Tags (Visible on Hover) */}
              <motion.div
                className="flex gap-2 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredSide === "right" ? 1 : 0 }}
              >
                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded text-blue-200">
                  MGI Paper
                </span>
                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded text-blue-200">
                  MGI Trading
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Link>
    </main>
  );
}
