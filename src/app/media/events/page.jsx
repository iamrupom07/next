// app/media/events/page.jsx
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronRight, Search, Filter, ArrowRight } from "lucide-react";
import Link from "next/link";

// --- 1. Expanded Mock Data (12 Items) ---
const allEvents = [
  {
    id: 1,
    date: { day: "12", month: "OCT", year: "2023" },
    title: "Annual General Meeting 2023",
    category: "Corporate",
    location: "Headquarters, Dhaka",
    excerpt:
      "Strategic planning and financial review of the fiscal year 2022-2023. Key decisions made regarding expansion of the Oil division.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
  },
  {
    id: 2,
    date: { day: "28", month: "SEP", year: "2023" },
    title: "National Export Gold Trophy",
    category: "Award",
    location: "Bangabandhu Int. Conference Center",
    excerpt:
      "Majumder Products Ltd awarded the National Export Gold Trophy by the Honorable Prime Minister for outstanding contribution.",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    date: { day: "15", month: "AUG", year: "2023" },
    title: "New Rice Unit Inauguration",
    category: "Expansion",
    location: "Factory Premises",
    excerpt:
      "Opening of the 4th Unit of Majumder Auto Rice Mills, increasing daily production capacity by 200 MT to meet national demand.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 4,
    date: { day: "05", month: "JUN", year: "2023" },
    title: "Sustainability Initiative Launch",
    category: "CSR",
    location: "Gazipur",
    excerpt:
      "Launching our 'Green Future' campaign, planting 5,000 trees around our factory premises to offset carbon footprint.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2813&auto=format&fit=crop",
  },
  {
    id: 5,
    date: { day: "20", month: "FEB", year: "2023" },
    title: "Dealer Conference 2023",
    category: "Corporate",
    location: "Radisson Blu",
    excerpt:
      "Over 500 dealers nationwide gathered to celebrate the success of our supply chain network and new product lines.",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop",
  },
  {
    id: 6,
    date: { day: "10", month: "DEC", year: "2022" },
    title: "Best Agro Brand Award",
    category: "Award",
    location: "Dhaka Sheraton",
    excerpt:
      "Recognized as the most trusted agro-brand of the year by the Bangladesh Brand Forum.",
    image:
      "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=2037&auto=format&fit=crop",
  },
  {
    id: 7,
    date: { day: "15", month: "NOV", year: "2022" },
    title: "Winter Blanket Distribution",
    category: "CSR",
    location: "North Bengal",
    excerpt:
      "Distributing 10,000 winter blankets to underprivileged communities in the northern districts.",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 8,
    date: { day: "01", month: "OCT", year: "2022" },
    title: "Q3 Financial Report",
    category: "Corporate",
    location: "Headquarters",
    excerpt:
      "Quarterly review shows a 15% increase in export revenue compared to the previous fiscal year.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2026&auto=format&fit=crop",
  },
  {
    id: 9,
    date: { day: "12", month: "JUL", year: "2022" },
    title: "Oil Refinery Safety Audit",
    category: "Expansion",
    location: "Factory Premises",
    excerpt:
      "Achieved ISO 45001 certification for occupational health and safety management systems.",
    image:
      "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 10,
    date: { day: "25", month: "MAY", year: "2022" },
    title: "New Export Partnership",
    category: "Expansion",
    location: "Dubai, UAE",
    excerpt:
      "Signed a strategic MOU with Middle Eastern distributors to export aromatic rice.",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 11,
    date: { day: "14", month: "APR", year: "2022" },
    title: "Pohela Boishakh Celebration",
    category: "Corporate",
    location: "Headquarters",
    excerpt:
      "Celebrating the Bengali New Year with employees and their families at the corporate office.",
    image:
      "https://images.unsplash.com/photo-1604514288506-a6d10d65b1df?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 12,
    date: { day: "08", month: "MAR", year: "2022" },
    title: "Women's Day Initiative",
    category: "CSR",
    location: "Dhaka",
    excerpt:
      "Launching a scholarship program for female students in agricultural studies.",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop",
  },
];

const EVENTS_PER_PAGE = 5;

export default function EventsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState("All");

  // Stores the full list of events after filtering by Search/Year
  const [filteredEvents, setFilteredEvents] = useState(allEvents);

  // Stores the slice of events currently visible to the user
  const [visibleEvents, setVisibleEvents] = useState([]);

  // Tracks how many items to show
  const [visibleCount, setVisibleCount] = useState(EVENTS_PER_PAGE);

  // --- Filtering Logic ---
  useEffect(() => {
    let result = allEvents;

    // Filter by Year
    if (selectedYear !== "All") {
      result = result.filter((event) => event.date.year === selectedYear);
    }

    // Filter by Search Term
    if (searchTerm) {
      result = result.filter(
        (event) =>
          event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredEvents(result);
    // Reset visible count when filters change so we start from the top
    setVisibleCount(EVENTS_PER_PAGE);
  }, [searchTerm, selectedYear]);

  // --- Pagination Logic ---
  useEffect(() => {
    // Slice the filtered list based on the current count
    setVisibleEvents(filteredEvents.slice(0, visibleCount));
  }, [filteredEvents, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + EVENTS_PER_PAGE);
  };

  const years = ["All", "2026", "2025", "2024", "2023", "2022"];

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-[#0F2A44] text-white pt-32 pb-16">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <Link href="/media" className="hover:text-white">
              Media
            </Link>
            <ChevronRight size={14} />
            <span className="text-white">Events</span>
          </div>
          <h1 className="text-5xl font-heading font-bold">News & Events</h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Controls Bar (Search & Filter) */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-12 flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* Year Filter */}
            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              <Filter size={18} className="text-gray-400 hidden md:block" />
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                    selectedYear === year
                      ? "bg-[#0F2A44] text-white shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline List */}
          <div className="relative border-l-2 border-gray-200 ml-4 md:ml-0 space-y-12">
            <AnimatePresence mode="popLayout">
              {visibleEvents.length > 0 ? (
                visibleEvents.map((event, idx) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: 0.1 }}
                    className="relative pl-8 md:pl-12"
                  >
                    {/* Timeline Dot */}
                    <span className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-white border-4 border-primary shadow-sm z-10" />

                    <div className="group grid grid-cols-1 md:grid-cols-12 gap-0 md:gap-8 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-primary/20 transition-all duration-300">
                      {/* Left: Date & Info (Desktop) */}
                      <div className="md:col-span-3 bg-gray-50 p-6 flex flex-col justify-center border-r border-gray-100 group-hover:bg-[#0F2A44] group-hover:text-white transition-colors duration-300">
                        <div className="mb-4">
                          <span className="block text-4xl font-bold font-heading text-primary group-hover:text-white transition-colors">
                            {event.date.day}
                          </span>
                          <span className="block text-sm font-bold uppercase tracking-widest text-gray-500 group-hover:text-gray-400">
                            {event.date.month} {event.date.year}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 group-hover:text-gray-300">
                          <MapPin size={14} /> {event.location}
                        </div>
                      </div>

                      {/* Middle: Content */}
                      <div className="md:col-span-6 p-6 md:py-8 flex flex-col justify-center">
                        <div className="mb-3">
                          <span
                            className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wide ${
                              event.category === "Award"
                                ? "bg-amber-100 text-amber-700"
                                : event.category === "Expansion"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {event.category}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>

                        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                          {event.excerpt}
                        </p>

                        <Link
                          href={`/media/events/${event.id}`}
                          className="inline-flex items-center gap-2 text-sm font-bold text-neutral-900 hover:text-primary transition-colors"
                        >
                          Read Full Story <ArrowRight size={16} />
                        </Link>
                      </div>

                      {/* Right: Image */}
                      <div className="md:col-span-3 h-48 md:h-auto relative overflow-hidden">
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                          style={{ backgroundImage: `url('${event.image}')` }}
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="pl-12 py-12 text-center text-gray-500">
                  <p className="text-lg">
                    No events found matching your criteria.
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedYear("All");
                    }}
                    className="mt-4 text-primary font-bold hover:underline"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Load More Button */}
          {visibleCount < filteredEvents.length && (
            <div className="mt-16 text-center pl-4 md:pl-0">
              <button
                onClick={handleLoadMore}
                className="px-8 py-3 bg-white border border-gray-200 rounded-full text-sm font-bold text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm active:scale-95"
              >
                Load More Events ({filteredEvents.length - visibleCount}{" "}
                remaining)
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
