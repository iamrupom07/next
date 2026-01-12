// components/sections/CompaniesShowcase.jsx
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Droplet, Wheat, Package, TrendingUp, ArrowRight } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

const companies = [
  {
    name: "MGI Oil Industries",
    description: "Manufacturing premium quality edible oils for households.",
    icon: Droplet,
    color: "bg-amber-100 text-amber-600",
    href: "/companies/oil-industries",
  },
  {
    name: "MGI Auto Rice Mills",
    description: "State-of-the-art rice processing with modern technology.",
    icon: Wheat,
    color: "bg-green-100 text-green-600",
    href: "/companies/rice-mills",
  },
  {
    name: "MGI Paper & Packaging",
    description: "Sustainable cardboard and paper products for industries.",
    icon: Package,
    color: "bg-purple-100 text-purple-600",
    href: "/companies/paper-packaging",
  },
  {
    name: "MGI Trading",
    description:
      "Strategic global trading partnerships driving business growth.",
    icon: TrendingUp,
    color: "bg-pink-100 text-pink-600",
    href: "/companies/trading",
  },
];

export default function CompaniesShowcase() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Our Businesses"
          title="Diverse Companies, One Vision"
          description="Explore our family of companies working together to deliver excellence in every sector."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-neutral-offWhite p-8 rounded-2xl border border-gray-100 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div
                className={`w-14 h-14 rounded-xl ${company.color} flex items-center justify-center mb-6`}
              >
                <company.icon size={28} />
              </div>

              <h3 className="text-xl font-bold font-heading text-neutral-charcoal mb-3 group-hover:text-primary transition-colors">
                {company.name}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {company.description}
              </p>

              <Link
                href={company.href}
                className="inline-flex items-center text-sm font-semibold text-primary group-hover:underline"
              >
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
