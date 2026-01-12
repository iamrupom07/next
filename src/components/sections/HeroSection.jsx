// components/sections/HeroSection.jsx
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Minus } from "lucide-react";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop",
    eyebrow: "MGI Oil Industries",
    title: "Pure Quality,<br />Healthy Life",
    description:
      "Experience the purity of nature with our premium mustard and soybean oils, extracted using advanced technology to ensure heart-healthy nutrition for your family.",
    cta: { label: "View Products", href: "/companies/oil-industries" },
    color: "#F5B400", // Gold
    accent: "from-amber-500 to-yellow-600",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=2940&auto=format&fit=crop",
    eyebrow: "MGI Auto Rice Mills",
    title: "The Grain of<br />Excellence",
    description:
      "From the fertile fields of Bangladesh to your dining table. Our automated mills ensure every grain is polished, nutritious, and free from impurities.",
    cta: { label: "Our Rice Varieties", href: "/companies/rice-mills" },
    color: "#10B981", // Green
    accent: "from-emerald-500 to-green-600",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1494412685616-a5d310fbb07d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    eyebrow: "MGI Paper & Packaging",
    title: "Sustainable<br />Solutions",
    description:
      "Driving industrial growth with eco-friendly packaging solutions. We turn recycled materials into high-strength cardboard and paper products.",
    cta: { label: "Packaging Solutions", href: "/companies/paper-packaging" },
    color: "#8B5CF6", // Purple
    accent: "from-purple-500 to-indigo-600",
  },
];

const AUTOPLAY_DELAY = 6000;

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      nextSlide();
    }, AUTOPLAY_DELAY);
    return () => clearInterval(timer);
  }, [currentSlide, isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-neutral-900">
      {/* 1. Cinematic Background Layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          {/* Image */}
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />

          {/* Sophisticated Overlay Gradients */}
          {/* Darkens the left side heavily for text, keeps right side lighter */}
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-700 via-neutral-900/60 to-transparent" />

          {/* Bottom fade for smooth transition to next section */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-900 to-transparent" />

          {/* Accent Color Wash (Subtle) */}
          <div
            className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{ backgroundColor: slide.color }}
          />
        </motion.div>
      </AnimatePresence>

      {/* 2. Main Content Grid */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
          {/* Left Column: Text Content */}
          <div className="lg:col-span-8 flex flex-col justify-center pt-20 lg:pt-0">
            {/* === PREMIUM BADGE === */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mb-10 inline-flex"
            >
              <div className="group flex items-center gap-3 py-2.5 px-5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 shadow-2xl">
                <span className="relative flex h-2.5 w-2.5">
                  {/* Ping animation */}
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                  {/* Solid dot */}
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.7)]"></span>
                </span>
                <span className="text-xs font-bold tracking-[0.25em] text-white/90 uppercase font-heading group-hover:text-white transition-colors">
                  Welcome to Majumder Group
                </span>
              </div>
            </motion.div>

            {/* Dynamic Slide Content */}
            <AnimatePresence mode="wait">
              <div key={slide.id} className="relative">
                {/* Decorative Line */}
                <motion.div
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute -left-6 top-2 w-1 h-24 hidden lg:block"
                  style={{ backgroundColor: slide.color }}
                />

                {/* Eyebrow */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <span className="text-lg font-medium tracking-wide text-gray-300/80 font-heading">
                    0{slide.id} <span className="mx-2 opacity-50">/</span>{" "}
                    {slide.eyebrow}
                  </span>
                </motion.div>

                {/* Main Title - Massive & Impactful */}
                <motion.h1
                  initial={{ y: 80, opacity: 0, clipPath: "inset(100% 0 0 0)" }}
                  animate={{ y: 0, opacity: 1, clipPath: "inset(0% 0 0 0)" }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.215, 0.61, 0.355, 1],
                    delay: 0.3,
                  }}
                  className="font-heading font-bold text-6xl md:text-8xl lg:text-9xl text-white leading-[0.9] tracking-tight mb-8 drop-shadow-lg"
                  dangerouslySetInnerHTML={{ __html: slide.title }}
                />

                {/* Description - Frosted Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="max-w-xl mb-10"
                >
                  <p className="text-lg md:text-lg text-gray-100 leading-relaxed font-light">
                    {slide.description}
                  </p>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="flex flex-wrap items-center gap-6"
                >
                  <Link
                    href={slide.cta.href}
                    className={`relative overflow-hidden px-8 py-4 rounded-full font-bold text-white transition-all group`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${slide.accent} transition-all duration-300 opacity-100 group-hover:scale-105`}
                    />
                    <div className="relative flex items-center gap-3">
                      {slide.cta.label}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>

                  <Link
                    href="/about"
                    className="group flex items-center gap-3 px-6 py-4 text-white hover:text-primary transition-colors font-semibold"
                  >
                    <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                      <span className="w-1.5 h-1.5 bg-white rounded-full group-hover:bg-primary transition-colors" />
                    </div>
                    Explore Company
                  </Link>
                </motion.div>
              </div>
            </AnimatePresence>
          </div>

          {/* Right Column: Navigation Controls */}
          <div className="hidden lg:flex lg:col-span-4 flex-col justify-end pb-24 items-end pl-8">
            <div className="flex flex-col gap-6 items-end">
              {/* Pagination Dots */}
              <div className="flex gap-3 mb-4">
                {slides.map((s, index) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setCurrentSlide(index);
                    }}
                    className={`h-1 transition-all duration-500 rounded-full ${
                      currentSlide === index
                        ? "w-12 bg-white"
                        : "w-4 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setIsAutoPlaying(false);
                    prevSlide();
                  }}
                  className="w-14 h-14 backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white hover:text-black hover:border-white text-white flex items-center justify-center transition-all duration-300 rounded-full"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={() => {
                    setIsAutoPlaying(false);
                    nextSlide();
                  }}
                  className="w-14 h-14 backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white hover:text-black hover:border-white text-white flex items-center justify-center transition-all duration-300 rounded-full"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Progress Bar & Scroll Indicator */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="container mx-auto px-6 mb-8 flex items-end justify-between">
          {/* Scroll Mouse Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center gap-4 group cursor-pointer"
            onClick={() =>
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
            }
          >
            <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-1 group-hover:border-primary transition-colors">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-1 h-1.5 bg-white rounded-full group-hover:bg-primary transition-colors"
              />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 group-hover:text-white transition-colors hidden sm:block">
              Scroll Down
            </span>
          </motion.div>

          {/* Current Slide Number (Large) */}
          <div className="text-8xl font-bold text-white/5 font-heading hidden lg:block leading-none -mb-4">
            0{currentSlide + 1}
          </div>
        </div>

        {/* Slim Progress Bar */}
        {isAutoPlaying && (
          <div className="h-[2px] bg-white/10 w-full">
            <motion.div
              key={currentSlide}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: AUTOPLAY_DELAY / 1000, ease: "linear" }}
              className="h-full bg-primary shadow-[0_0_10px_rgba(10,163,227,0.8)]"
            />
          </div>
        )}
      </div>
    </section>
  );
}
