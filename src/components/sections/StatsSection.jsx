// components/sections/StatsSection.jsx
"use client";
import { useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { Users, Building2, Globe, Award, Briefcase } from "lucide-react";

// --- Counter Component ---
function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 20 });
  const display = useTransform(spring, (current) => Math.round(current));

  if (inView) {
    spring.set(value);
  }

  return <motion.span ref={ref}>{display}</motion.span>;
}

// --- Data ---
const stats = [
  {
    id: 1,
    value: 15,
    suffix: "+",
    label: "Years of Legacy",
    subLabel: "Since 2008",
    icon: Award,
  },
  {
    id: 2,
    value: 500,
    suffix: "+",
    label: "Team Members",
    subLabel: "Across 4 Divisions",
    icon: Users,
  },
  {
    id: 3,
    value: 64,
    suffix: " Dist.",
    label: "Nationwide Reach",
    subLabel: "Distribution Network",
    icon: Globe,
  },
  {
    id: 4,
    value: 4,
    suffix: "",
    label: "Major Industries",
    subLabel: "Oil, Rice, Paper, Trading",
    icon: Building2,
  },
];

export default function StatsSection() {
  return (
    <section className="relative py-24 bg-[#F0F9FF] text-black overflow-hidden">
      {/* 1. Background Texture (World Map) */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-center bg-no-repeat bg-cover grayscale" />

      {/* 2. Background Gradient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold mb-4"
          >
            Scale that inspires <span className="text-primary">Confidence</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 font-light text-lg"
          >
            From a single trading unit to a diversified conglomerate, our
            numbers reflect our commitment to sustainable growth.
          </motion.p>
        </div>

        {/* 3. The Vertical Rhythm Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="group relative p-8 lg:py-12 lg:px-6 hover:bg-white/5 transition-colors duration-500 cursor-default"
            >
              {/* Top Highlight Line (On Hover) */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="flex flex-col items-center text-center">
                {/* Icon */}
                <div className="mb-6 p-3 rounded-2xl bg-white/5 border border-white/10 text-gray-400 group-hover:text-primary group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300">
                  <stat.icon size={28} strokeWidth={1.5} />
                </div>

                {/* Number */}
                <div className="mb-2">
                  <h3 className="text-5xl lg:text-6xl font-bold font-heading  tracking-tight  bg-clip-text bg-gradient-to-b from-white to-white/70">
                    <Counter value={stat.value} />
                    <span className="text-3xl lg:text-4xl ml-1 text-primary">
                      {stat.suffix}
                    </span>
                  </h3>
                </div>

                {/* Labels */}
                <h4 className="text-lg font-bold text-black mb-1 group-hover:text-primary transition-colors">
                  {stat.label}
                </h4>
                <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                  {stat.subLabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
