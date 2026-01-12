// app/media/gallery/page.jsx
"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Maximize2,
  X,
  ChevronLeft,
  Download,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// --- 1. Data Source ---
const categories = ["All", "Factory", "Events", "Products", "CSR"];

const galleryData = [
  {
    id: 1,
    category: "Factory",
    title: "Automated Sorting Line",
    src: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop",
    type: "landscape",
  },
  {
    id: 2,
    category: "Products",
    title: "Premium Rice Bran Oil",
    src: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887&auto=format&fit=crop",
    type: "portrait",
  },
  {
    id: 3,
    category: "Events",
    title: "National Export Trophy",
    src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2070&auto=format&fit=crop",
    type: "landscape",
  },
  {
    id: 4,
    category: "CSR",
    title: "Community Education Program",
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070&auto=format&fit=crop",
    type: "landscape",
  },
  {
    id: 5,
    category: "Factory",
    title: "Quality Control Lab",
    src: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070&auto=format&fit=crop",
    type: "portrait",
  },
  {
    id: 6,
    category: "Corporate",
    title: "Headquarters Facade",
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    type: "landscape",
  },
  {
    id: 7,
    category: "Products",
    title: "Joda Kobutor Rice",
    src: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=2940&auto=format&fit=crop",
    type: "landscape",
  },
  {
    id: 8,
    category: "Events",
    title: "Annual General Meeting",
    src: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
    type: "landscape",
  },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [filteredImages, setFilteredImages] = useState(galleryData);
  const [selectedImage, setSelectedImage] = useState(null); // null = closed, object = open

  // --- Filter Logic ---
  useEffect(() => {
    if (activeFilter === "All") {
      setFilteredImages(galleryData);
    } else {
      setFilteredImages(
        galleryData.filter((item) => item.category === activeFilter)
      );
    }
  }, [activeFilter]);

  // --- Lightbox Navigation Logic ---
  const handleNext = useCallback(() => {
    if (!selectedImage) return;
    const currentIndex = filteredImages.findIndex(
      (img) => img.id === selectedImage.id
    );
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  }, [filteredImages, selectedImage]);

  const handlePrev = useCallback(() => {
    if (!selectedImage) return;
    const currentIndex = filteredImages.findIndex(
      (img) => img.id === selectedImage.id
    );
    const prevIndex =
      (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[prevIndex]);
  }, [filteredImages, selectedImage]);

  // --- Keyboard Support (Esc, Left, Right) ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === "Escape") setSelectedImage(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    // Lock body scroll when modal is open
    if (selectedImage) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedImage, handleNext, handlePrev]);

  return (
    <main className="min-h-screen bg-neutral-100">
      {/* Header */}
      <div className="bg-[#0F2A44] text-white pt-32 pb-16">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <Link href="/media" className="hover:text-white">
              Media
            </Link>
            <ChevronRight size={14} />
            <span className="text-white">Gallery</span>
          </div>
          <h1 className="text-5xl font-heading font-bold">Visual Archive</h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-[#0F2A44] text-white shadow-lg scale-105"
                  : "bg-white text-gray-500 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid with AnimatePresence */}
        <motion.div
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
        >
          <AnimatePresence>
            {filteredImages.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="break-inside-avoid"
              >
                <div
                  onClick={() => setSelectedImage(item)}
                  className="group relative bg-white p-3 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  <div
                    className={`relative overflow-hidden rounded-xl bg-gray-200 ${
                      item.type === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url('${item.src}')` }}
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-white/20 backdrop-blur-md border border-white/50 text-white p-3 rounded-full">
                        <Maximize2 size={24} />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 px-1 pb-1 flex justify-between items-end">
                    <div>
                      <span className="text-xs font-bold text-primary uppercase tracking-wide">
                        {item.category}
                      </span>
                      <h4 className="font-bold text-neutral-800 text-lg leading-tight mt-1">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* =======================
          LIGHTBOX MODAL
      ======================= */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-10"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-50"
            >
              <X size={32} />
            </button>

            {/* Navigation Buttons (Desktop) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors hidden md:block z-50 p-4"
            >
              <ChevronLeft size={48} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors hidden md:block z-50 p-4"
            >
              <ChevronRight size={48} />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()} // Prevent clicking image from closing modal
            >
              <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl">
                {/* Using standard img for lightbox for better aspect ratio handling in modal */}
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain max-h-[80vh] bg-black"
                />
              </div>

              {/* Caption Bar */}
              <div className="w-full mt-6 flex justify-between items-center text-white">
                <div>
                  <h3 className="text-2xl font-bold font-heading">
                    {selectedImage.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {selectedImage.category}
                  </p>
                </div>

                {/* Download Button */}
                <a
                  href={selectedImage.src}
                  download
                  target="_blank"
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
                >
                  <Download size={16} /> Save
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
