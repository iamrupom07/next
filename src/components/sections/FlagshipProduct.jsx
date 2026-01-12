"use client";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle } from "lucide-react";

// Register GSAP Plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FlagshipProduct() {
  const containerRef = useRef(null);
  const bottleRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Bottle Parallax & Rotation
      gsap.to(bottleRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom top",
          scrub: 1,
        },
        y: -50,
        rotation: 6,
        scale: 1.05,
      });

      // Text Reveal
      gsap.from(textRef.current.children, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-24 bg-neutral-off_white overflow-hidden"
    >
      <div className="container px-4 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Content */}
        <div ref={textRef} className="space-y-8 order-2 lg:order-1">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-100 text-secondary-600 text-sm font-bold">
            Bangladesh's First
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-primary-900 leading-[1.1]">
            SWARNA Rice Bran Oil
            <span className="block text-2xl md:text-3xl text-secondary font-medium mt-2">
              The Gold Standard of Health
            </span>
          </h2>

          <p className="text-neutral-600 text-lg leading-relaxed">
            Launched in 2011, SWARNA revolutionized the edible oil market. Rich
            in natural antioxidants and Oryzanol, it features a high smoke point
            of 254°C, making it the perfect choice for Asian cooking.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Heart Healthy",
              "High Smoke Point",
              "Natural Vitamin E",
              "Zero Trans Fat",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <CheckCircle className="text-primary w-5 h-5" />
                <span className="font-medium text-neutral-700">{feature}</span>
              </div>
            ))}
          </div>

          <button className="bg-primary text-white px-8 py-3 rounded-md font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary/30">
            View Nutritional Facts
          </button>
        </div>

        {/* Right: Image (Mockup) */}
        <div className="order-1 lg:order-2 flex justify-center relative">
          {/* Decorative Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent-rice/40 rounded-full blur-3xl -z-10" />

          <div ref={bottleRef} className="relative z-10">
            {/* Placeholder for Product Bottle */}
            <div className="w-[300px] h-[500px] bg-gradient-to-b from-secondary-100 to-secondary-500 rounded-3xl shadow-2xl flex items-center justify-center border-4 border-white/50 backdrop-blur-sm">
              <span className="text-white font-bold text-3xl rotate-[-90deg]">
                SWARNA BOTTLE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
