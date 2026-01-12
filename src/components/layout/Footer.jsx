// components/layout/Footer.jsx
"use client";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <div className="flex flex-col">
      {/* =========================================
          PART 1: GET IN TOUCH & MAP SECTION
      ========================================= */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Contact Info */}
            <div className="flex flex-col justify-center">
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2">
                Contact Us
              </span>
              <h2 className="text-4xl font-heading font-bold text-slate-900 mb-6">
                Get In Touch
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Interested in doing business with Majumder Group? Contact us to
                see what we can do for you.
              </p>

              <div className="space-y-8">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary shrink-0 mt-1">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">
                      Corporate Office
                    </h4>
                    <p className="text-slate-500 leading-relaxed">
                      Planners' Tower (Level-12),
                      <br />
                      13/A, Bir Uttam C.R. Datta (Sonargaon) Road
                      <br />
                      Bangla Motor, Dhaka-1000, Bangladesh
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary shrink-0 mt-1">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">
                      Business Hours
                    </h4>
                    <p className="text-slate-500">
                      Saturday - Thursday: 9:00am - 7:00pm
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary shrink-0 mt-1">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Email Us</h4>
                    <a
                      href="mailto:majumdergroupindustries@gmail.com"
                      className="text-primary hover:underline font-medium max-sm:text-sm"
                    >
                      majumdergroupindustries@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone Numbers (Categorized) */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary shrink-0 mt-1">
                    <Phone size={20} />
                  </div>
                  <div className="space-y-3 w-full">
                    <h4 className="font-bold text-slate-900">Call Us</h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Export */}
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">
                          Export Items
                        </p>
                        <a
                          href="tel:008801730714185"
                          className="text-slate-900 font-semibold hover:text-primary transition-colors"
                        >
                          +880 1730-714185
                        </a>
                      </div>

                      {/* General Query */}
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">
                          General Query
                        </p>
                        <a
                          href="tel:01766666701"
                          className="text-slate-900 font-semibold hover:text-primary transition-colors"
                        >
                          +880 1766-666701
                        </a>
                      </div>

                      {/* Rice */}
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 md:col-span-2">
                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">
                          Rice Division
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                          <a
                            href="tel:008801766666704"
                            className="text-slate-900 font-semibold hover:text-primary transition-colors"
                          >
                            +880 1766-666704
                          </a>
                          <span className="hidden sm:inline text-slate-300">
                            |
                          </span>
                          <a
                            href="tel:008801715603515"
                            className="text-slate-900 font-semibold hover:text-primary transition-colors"
                          >
                            +880 1715-603515
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Map */}
            <div className="h-[400px] lg:h-auto min-h-[400px] w-full bg-slate-100 rounded-2xl overflow-hidden shadow-lg border border-slate-200 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d228.25130608108645!2d90.3930006!3d23.7466342!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8bd925c2cb3%3A0x3c420d220ff82d71!2sMAJUMDER%20GROUP%20OF%20INDUSTRIES!5e0!3m2!1sen!2sbd!4v1768146719694!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          PART 2: SIMPLE LIGHT BLUE FOOTER
      ========================================= */}
      <footer className="bg-sky-50 border-t border-sky-100 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* 1. Brand */}
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="inline-block mb-4">
                <h2 className="font-heading font-extrabold text-2xl tracking-tighter text-slate-900">
                  <Image alt="logo" height={70} width={70} src={"/logo.png"} />
                </h2>
              </Link>
              <p className="text-slate-600 text-sm leading-relaxed max-w-sm mb-6">
                A progressive agro-based conglomerate providing quality edible
                oil, rice, and paper products since 2008.
              </p>
              <div className="flex gap-3">
                {[Facebook, Linkedin, Twitter, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-8 h-8 rounded-full bg-white border border-blue-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white hover:border-primary transition-all"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* 2. Companies */}
            <div>
              <h3 className="font-bold text-slate-900 mb-4">Our Companies</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/companies/oil-industries"
                    className="text-slate-600 hover:text-primary transition-colors"
                  >
                    MGI Oil Industries
                  </Link>
                </li>
                <li>
                  <Link
                    href="/companies/rice-mills"
                    className="text-slate-600 hover:text-primary transition-colors"
                  >
                    MGI Auto Rice Mills
                  </Link>
                </li>
                <li>
                  <Link
                    href="/companies/paper-packaging"
                    className="text-slate-600 hover:text-primary transition-colors"
                  >
                    MGI Paper & Packaging
                  </Link>
                </li>
                <li>
                  <Link
                    href="/companies/trading"
                    className="text-slate-600 hover:text-primary transition-colors"
                  >
                    MGI Trading
                  </Link>
                </li>
              </ul>
            </div>

            {/* 3. Quick Links */}
            <div>
              <h3 className="font-bold text-slate-900 mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/about"
                    className="text-slate-600 hover:text-primary transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products"
                    className="text-slate-600 hover:text-primary transition-colors"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sustainability"
                    className="text-slate-600 hover:text-primary transition-colors"
                  >
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-slate-600 hover:text-primary transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="border-t border-sky-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© 2026 Majumder Group of Industries. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-primary">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
