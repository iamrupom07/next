// app/companies/page.jsx
"use client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Trophy,
  Globe,
  Wheat,
  Droplet,
  History,
  Factory,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";

// Shared Heading Component
const SectionLabel = ({ text, color }) => (
  <div className="flex items-center gap-3 mb-6">
    <span className={`h-[2px] w-10 ${color}`}></span>
    <span
      className={`font-bold uppercase tracking-widest text-sm ${color.replace(
        "bg-",
        "text-"
      )}`}
    >
      {text}
    </span>
  </div>
);

export default function SisterConcernsPage() {
  return (
    <main className="bg-white">
      {/* Page Header */}
      <section
        className="pt-32 pb-16 bg-neutral-700 text-white"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop')`,
        }}
      >
        <div className="container mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-heading font-bold mb-6"
          >
            Our Sister Concerns
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Driving the national economy through three pillars of excellence:
            Manufacturing, Trading, and Processing.
          </motion.p>
        </div>
      </section>

      {/* =========================================================
          SECTION 1: MAJUMDER PRODUCTS LTD (Oil & Processing)
          Theme: Gold/Amber (Oil) | Focus: Awards & Innovation
      ========================================================= */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionLabel
                text="Food Processing & Export"
                color="bg-amber-500"
              />

              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-neutral-900 mb-6 leading-tight">
                Majumder <br /> Products Ltd.
              </h2>

              <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed mb-8">
                <p>
                  Launched in <strong className="text-neutral-900">2012</strong>
                  , Majumder Products Ltd. stands as one of the largest
                  agricultural food processing companies in Bangladesh. We
                  pioneered the concept of manufacturing Edible Oil directly
                  from rice bran sourced from our local agricultural lands.
                </p>
                <p>
                  Home to the premium{" "}
                  <strong className="text-amber-600">
                    SWARNA Rice Bran Oil
                  </strong>
                  , we serve the market with high-quality Rice & DORB while
                  acting as a major commodity exporter helping the national
                  economy.
                </p>
              </div>

              {/* Awards Highlight Box */}
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 flex gap-4 items-start mb-8">
                <div className="p-3 bg-amber-100 rounded-full text-amber-600 shrink-0">
                  <Trophy size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900 text-lg">
                    National Export Gold Trophy
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Awarded as the highest exporter by BCCI for two consecutive
                    years, recognizing our contribution to Bangladesh's export
                    sector.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  "Rice Bran Oil (SWARNA)",
                  "Premium Rice",
                  "DORB",
                  "Global Export",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/companypic.webp')",
                  }} // Oil/Factory Abstract
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Floating Elements */}
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <Droplet className="w-12 h-12 text-amber-400 mb-4" />
                  <h3 className="text-2xl font-bold mb-2">
                    Pioneers of Bran Oil
                  </h3>
                  <p className="text-white/80 text-sm">
                    First company to introduce direct rice bran oil extraction.
                  </p>
                </div>
              </div>

              {/* Decorative Circle */}
              <div className="absolute -z-10 top-10 -right-10 w-64 h-64 bg-amber-100 rounded-full blur-3xl opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: MAJUMDER TRADERS (Global Trading)
          Theme: Navy/Blue (Logistics) | Focus: Heritage & Logistics
      ========================================================= */}
      <section className="py-24 bg-neutral-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Visual (Swapped Order for Desktop) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative border-[8px] border-white">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: "url('companypic4.avif')",
                  }} // Logistics/Port
                />

                {/* Years Badge */}
                <div className="absolute top-6 right-6 bg-blue-600 text-white p-4 rounded-xl shadow-lg text-center">
                  <span className="block text-xs uppercase tracking-wider opacity-80">
                    Est.
                  </span>
                  <span className="block text-2xl font-bold font-heading">
                    1982
                  </span>
                </div>
              </div>

              {/* Stats/Imports Card */}
              <div className="absolute -bottom-8 -right-4 lg:-right-12 bg-white p-6 rounded-xl shadow-xl max-w-xs z-10">
                <h5 className="font-bold text-neutral-900 mb-3 flex items-center gap-2">
                  <Globe size={18} className="text-blue-600" /> Key Imports
                </h5>
                <div className="flex flex-wrap gap-2">
                  {["Rice", "Dal", "Sugar", "Wheat", "Cotton"].map((item) => (
                    <span
                      key={item}
                      className="text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-1 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <SectionLabel
                text="Global Trading & Logistics"
                color="bg-blue-600"
              />

              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-neutral-900 mb-6 leading-tight">
                Majumder <br /> Traders
              </h2>

              <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed mb-8">
                <p>
                  Established in{" "}
                  <strong className="text-neutral-900">1982</strong>, Majumder
                  Traders represents our foundation in the business world.
                  Originally our first step into trading, it has grown rapidly
                  to deal with multiple commodities across borders.
                </p>
                <p>
                  In 2012, it was integrated under Majumder Group Industries to
                  expand its horizon. Today, it is one of the most prestigious
                  trading organizations in the country, importing essential
                  agricultural goods and exporting edible oils and fatty acids.
                </p>
              </div>

              {/* Timeline Feature */}
              <div className="border-l-2 border-blue-200 pl-6 space-y-6">
                <div className="relative">
                  <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm"></span>
                  <h5 className="font-bold text-neutral-900">1982</h5>
                  <p className="text-sm text-gray-500">
                    Started journey as a standalone trading entity.
                  </p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-blue-400 border-4 border-white shadow-sm"></span>
                  <h5 className="font-bold text-neutral-900">2012</h5>
                  <p className="text-sm text-gray-500">
                    Merged with Majumder Group for strategic expansion.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: MAJUMDER AUTO RICE MILL (Technology)
          Theme: Emerald/Green (Agriculture) | Focus: Brands & Tech
      ========================================================= */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionLabel
                text="Advanced Milling Technology"
                color="bg-emerald-600"
              />

              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-neutral-900 mb-6 leading-tight">
                Majumder <br /> Auto Rice Mill
              </h2>

              <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed mb-8">
                <p>
                  The powerhouse behind the trusted{" "}
                  <strong className="text-emerald-700">
                    "Joda Kobutor Marka"
                  </strong>{" "}
                  brand. Majumder Auto Rice Mill was one of the few pioneers in
                  Bangladesh to transition to fully Automatic Rice Milling
                  technology.
                </p>
                <p>
                  Our facility is dedicated to processing the largest variety of
                  quality rice. By combining modern sorting technology with
                  traditional grain knowledge, we ensure every bag of rice
                  represents purity and taste.
                </p>
              </div>

              {/* Product List */}
              <div className="bg-emerald-50 rounded-2xl p-8 mb-8">
                <h4 className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
                  <Factory size={20} className="text-emerald-600" /> Premium
                  Varieties
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    "Gutti Swarna Rice",
                    "Super Balam Rice",
                    "Super Miniket Rice",
                    "Swarna Rice",
                    "Attash Rice",
                  ].map((rice) => (
                    <div
                      key={rice}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <CheckCircle2 size={16} className="text-emerald-500" />
                      {rice}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Main Image */}
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/companypic2.avif')",
                  }} // Rice Mill/Grain
                />
                <div className="absolute inset-0 bg-emerald-900/10 mix-blend-multiply" />
              </div>

              {/* Brand Floating Card */}
              <div className="absolute -bottom-6 -left-6 lg:-left-12 bg-white p-6 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.1)] border-t-4 border-emerald-500 w-64">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">
                  Signature Brand
                </p>
                <h3 className="text-xl font-heading font-bold text-emerald-800">
                  Joda Kobutor <br /> Marka
                </h3>
                <div className="mt-3 flex items-center gap-2 text-sm text-emerald-600 font-medium">
                  <Wheat size={16} /> Symbol of Trust
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
