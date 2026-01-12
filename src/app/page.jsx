// app/page.jsx
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import CompaniesShowcase from "@/components/sections/CompaniesShowcase";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import { ArrowRight } from "lucide-react";
import AboutSnapshot from "@/components/sections/AboutSnapshot";

export default function Home() {
  return (
    <>
      <HeroSection />

      <AboutSnapshot />

      <StatsSection />

      <CompaniesShowcase />

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary-dark text-black text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Quality Products, Ethical Business
          </h2>
          <p className="text-xl opacity-90 mb-10">
            Join hands with one of Bangladesh's leading agro-based
            conglomerates. Explore our products or contact us for partnership
            opportunities.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#29AFE8] text-white font-bold transition hover:bg-blue-500"
            >
              {" "}
              View Products{" "}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
