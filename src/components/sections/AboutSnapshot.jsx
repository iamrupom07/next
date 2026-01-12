// components/sections/AboutSnapshot.jsx
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Users, Building2, Globe } from "lucide-react";

const stats = [
  { label: "Employees", value: "500+", icon: Users },
  { label: "Business Units", value: "04", icon: Building2 },
  { label: "Global Reach", value: "Nationwide", icon: Globe },
];

export default function AboutSnapshot() {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Subtle Background Texture */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gray-50 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/4" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT: Architectural Image Layering */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              {/* Image 1: Main Portrait */}
              <div className="w-4/5 rounded-2xl overflow-hidden shadow-2xl rounded-2xl">
                <div
                  className="aspect-[3/4] bg-cover bg-center hover:scale-105 transition-transform duration-700 ease-out "
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop')",
                  }}
                />
              </div>

              {/* Image 2: Overlapping Landscape (Detail Shot) */}
              <div className="absolute bottom-12 -right-4 lg:-right-12 w-3/5 rounded-2xl overflow-hidden shadow-xl border-4 border-white z-20">
                <div
                  className="aspect-video bg-cover bg-center hover:scale-110 transition-transform duration-700 ease-out"
                  style={{
                    backgroundImage: "url('/companypic3.avif')",
                  }} // Rice/Grain detail
                />
              </div>

              {/* Floating Glass Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute top-12 -right-4 lg:-right-8 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl shadow-lg z-30 max-w-[180px]"
              >
                <p className="text-5xl font-bold text-primary font-heading mb-1">
                  15+
                </p>
                <p className="text-xs font-bold text-neutral-800 uppercase tracking-wider">
                  Years of <br />
                  Industrial Excellence
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT: Editorial Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pl-10"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Our Story
            </div>

            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-neutral-900 leading-[1.15] mb-6">
              Transforming Nature into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-600">
                Quality Living
              </span>
            </h2>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Majumder Group of Industries (MGI) started as a vision in 2008.
              From a humble trading beginning, we have evolved into a
              manufacturing powerhouse.
            </p>

            <p className="text-base text-gray-500 mb-10 leading-relaxed font-light">
              Today, we operate state-of-the-art Oil Refineries and Auto Rice
              Mills, combining traditional values with modern technology to
              deliver purity to millions of households across Bangladesh.
            </p>

            {/* Dynamic Stats Grid */}
            {/* <div className="grid grid-cols-3 gap-6 border-y border-gray-100 py-8 mb-10">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center lg:text-left">
                  <div className="inline-flex p-2 rounded-lg bg-gray-50 text-neutral-600 mb-3">
                    <stat.icon size={20} />
                  </div>
                  <h4 className="text-2xl font-bold text-neutral-900 mb-1">
                    {stat.value}
                  </h4>
                  <p className="text-xs text-gray-500 uppercase font-medium tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div> */}

            {/* Action Area */}
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#29AFE8] text-white font-bold transition hover:shadow-lg"
              >
                {" "}
                Discover MGI{" "}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />{" "}
              </Link>

              <Link
                href="/companies"
                className="text-neutral-600 font-semibold hover:text-primary transition-colors"
              >
                View Subsidiaries
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
