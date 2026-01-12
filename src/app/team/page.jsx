// app/about/team/page.jsx
"use client";
import { motion } from "framer-motion";
import { Linkedin, Mail, Quote, ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

// ... (Keep existing mock data: chairman, directors, management) ...
const chairman = {
  name: "Abdul Majumder",
  title: "Founder & Chairman",
  image:
    "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2070&auto=format&fit=crop",
  quote:
    "Success is not just about financial growth; it is about the positive impact we leave on our community and the nation.",
  bio: "A visionary leader with over 40 years of industry experience. He established Majumder Group in 2008 with a mission to revolutionize the agro-processing sector in Bangladesh.",
};

const directors = [
  {
    name: "Sarah Majumder",
    title: "Managing Director",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop",
  },
  {
    name: "Rahim Ahmed",
    title: "Director, Operations",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Tanvir Hasan",
    title: "Director, Finance",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Elena Roy",
    title: "Director, HR",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
  },
];

const management = [
  {
    name: "Kazi Nabil",
    title: "General Manager",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
  },
  {
    name: "Fatema Begum",
    title: "Head of HR",
    image:
      "https://images.unsplash.com/photo-1598550832205-dfa7d6b7b906?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Rafiqul Islam",
    title: "Head of Sales",
    image:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Nasreen Akter",
    title: "Supply Chain Lead",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Zahir Uddin",
    title: "Chief Accountant",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Farhana Yeasmin",
    title: "Brand Manager",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
  },
  {
    name: "Kamrul Hasan",
    title: "Plant Manager",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop",
  },
  {
    name: "Selim Reza",
    title: "IT Head",
    image:
      "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section
        className="bg-white pt-32 pb-20 border-b border-gray-100"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop')",
        }}
      >
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <span className="text-gray-200 font-bold tracking-widest uppercase text-sm mb-4 block">
              Our Leadership
            </span>
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-slate-900 mb-6">
              Guiding the Future
            </h1>
            <p className="text-gray-200 text-lg leading-relaxed">
              Meet the distinguished leaders and dedicated executives who are
              driving Majumder Group towards new horizons of excellence and
              sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Chairman Section (Unchanged) */}
      <section className="py-24 bg-[#0F2A44] text-white overflow-hidden relative">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl">
                <div
                  className="aspect-[4/3] bg-cover bg-center"
                  style={{ backgroundImage: `url('${chairman.image}')` }}
                />
              </div>
              <div className="absolute top-6 left-6 w-full h-full border-2 border-primary/30 rounded-2xl -z-0" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <Quote className="text-primary w-12 h-12 mb-6 fill-primary/20" />
                <h2 className="text-3xl md:text-4xl font-heading font-bold leading-tight mb-6 italic">
                  "{chairman.quote}"
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {chairman.bio}
                </p>
              </div>
              <div className="flex items-center gap-4 pt-8 border-t border-white/10">
                <div>
                  <h3 className="text-2xl font-bold">{chairman.name}</h3>
                  <p className="text-primary font-medium">{chairman.title}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =======================================
          BOARD OF DIRECTORS (New Design)
      ======================================= */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-2">
                Board of Directors
              </h2>
              <p className="text-slate-500">
                The strategic pillars of our organization.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
            {directors.map((director, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[450px] w-full rounded-2xl overflow-hidden cursor-pointer"
              >
                {/* Full Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 "
                  style={{ backgroundImage: `url('${director.image}')` }}
                />

                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Content Container */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end ">
                  {/* Decorative Border Accent */}
                  <div className="absolute bottom-6 left-6 h-12 w-1 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom " />

                  <div className="pl-4 transition-transform duration-300 group-hover:translate-x-1">
                    <h3 className="text-2xl font-bold text-white mb-1 leading-tight">
                      {director.name}
                    </h3>
                    <p className="text-gray-300 text-sm font-medium tracking-wide uppercase">
                      {director.title}
                    </p>

                    {/* Social Icons (Reveal on Hover) */}
                    <div className="flex items-center gap-3 mt-0 h-0 opacity-0 group-hover:h-auto group-hover:mt-4 group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                      <Link
                        href="#"
                        className="p-2 rounded-full bg-white/10 text-white hover:bg-primary hover:text-white transition-colors"
                      >
                        <Linkedin size={18} />
                      </Link>
                      <Link
                        href="#"
                        className="p-2 rounded-full bg-white/10 text-white hover:bg-primary hover:text-white transition-colors"
                      >
                        <Mail size={18} />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Top Right "View" Icon */}
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Plus className="text-white" size={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Management Section (Unchanged) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Executive Management
            </h2>
            <p className="text-slate-500">
              Our operational leaders ensuring excellence across every division,
              from production to supply chain.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
            {management.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-gray-100 group-hover:border-primary transition-colors duration-300 p-1 bg-white">
                  <div
                    className="w-full h-full rounded-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${member.image}')` }}
                  />
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  {member.name}
                </h4>
                <p className="text-sm text-slate-500 font-medium">
                  {member.title}
                </p>
                <div className="flex gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="w-1 h-1 rounded-full bg-primary" />
                  <span className="w-1 h-1 rounded-full bg-primary" />
                  <span className="w-1 h-1 rounded-full bg-primary" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA (Unchanged) */}
      <section className="py-20 bg-slate-100 border-t border-gray-200">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-heading font-bold text-slate-900 mb-6">
            Want to join our team?
          </h2>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#0F2A44] text-white rounded-lg font-bold hover:bg-primary transition-colors shadow-lg shadow-blue-900/20"
          >
            See Open Positions <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
