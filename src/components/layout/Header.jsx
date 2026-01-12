"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation"; // Added to detect current page
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Sister Concerns", href: "/sister-concerns" },
  {
    name: "Our Brands",
    href: "/brands",
    submenu: [
      { name: "Swarna Jora Kobutor", href: "/products/swarna" },
      { name: "Rice", href: "/products/rice" },
    ],
  },
  {
    name: "Media",
    href: "/media",
    submenu: [
      { name: "Events", href: "/media/events" },
      { name: "Gallery", href: "/media/gallery" },
    ],
  },
  { name: "Team", href: "/team" },
];

const DesktopNavItem = ({ link, isActive }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        href={link.href}
        className={`transition-all duration-300 flex items-center gap-2 text-sm font-medium px-5 py-2 rounded-full whitespace-nowrap ${
          isActive
            ? "bg-red-600 text-white shadow-md" // Active Style
            : "text-white hover:text-gray-300" // Inactive Style
        }`}
      >
        {link.name}
        {link.submenu && (
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${
              isHovered ? "rotate-180" : ""
            }`}
          />
        )}
      </Link>

      {/* Desktop Submenu */}
      <AnimatePresence>
        {link.submenu && isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-1/2 -translate-x-1/2 min-w-[180px] backdrop-blur-md border bg-red-500 border-white/10 rounded-[14px] p-2 shadow-2xl mt-2"
          >
            {link.submenu.map((sub) => (
              <Link
                key={sub.name}
                href={sub.href}
                className="block px-4 py-2 text-sm text-gray-100 hover:text-white hover:bg-white/10 rounded-[12px] transition-colors"
              >
                {sub.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState(null);

  const pathname = usePathname(); // Get current URL path
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const toggleMobileSubmenu = (name) => {
    setActiveMobileSubmenu(activeMobileSubmenu === name ? null : name);
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-black/80 backdrop-blur-md py-3 border-white/10"
            : "bg-transparent py-5 border-transparent"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center">
          <Link href="/" className="relative z-50">
            <Image
              src="/logo.png"
              alt="Majumder Group"
              width={80}
              height={80}
              className="w-16 max-sm:w-12 h-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              // Logic to determine if link is active
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));

              return (
                <DesktopNavItem
                  key={link.name}
                  link={link}
                  isActive={isActive}
                />
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button
              asChild
              className="rounded-full border border-white/30 bg-transparent hover:bg-red-600 hover:text-white text-white px-6 transition-all"
            >
              <Link href="/contact">Let's Talk</Link>
            </Button>
          </div>

          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden text-white z-50 p-2"
          >
            {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-black lg:hidden pt-24 px-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <div key={link.name} className="border-b border-white/5 pb-4">
                    <div className="flex justify-between items-center">
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileOpen(false)}
                        className={`text-lg font-semibold px-6 py-2 rounded-full ${
                          isActive ? "bg-red-600 text-white" : "text-white"
                        }`}
                      >
                        {link.name}
                      </Link>

                      {link.submenu && (
                        <button
                          onClick={() => toggleMobileSubmenu(link.name)}
                          className="p-3 text-white bg-white/5 rounded-full"
                        >
                          <ChevronDown
                            size={20}
                            className={`transition-transform duration-300 ${
                              activeMobileSubmenu === link.name
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {/* --- ADDED SUBMENU SECTION BELOW --- */}
                    <AnimatePresence>
                      {link.submenu && activeMobileSubmenu === link.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-3 mt-4 ml-6 border-l-2 border-red-600/50 pl-4">
                            {link.submenu.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                onClick={() => setIsMobileOpen(false)}
                                className="text-gray-300 hover:text-white text-base py-1"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {/* --- END SUBMENU SECTION --- */}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
