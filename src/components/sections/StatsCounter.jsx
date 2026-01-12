"use client";
import { Users, Award, Leaf, Calendar } from "lucide-react";

const stats = [
  { label: "Years of Excellence", value: "15+", icon: Calendar },
  { label: "Rice Bran Oil Brand", value: "1st", icon: Award },
  { label: "Natural & Pure", value: "100%", icon: Leaf },
  { label: "Happy Customers", value: "50K+", icon: Users },
];

export default function StatsCounter() {
  return (
    <section className="py-10 bg-primary relative -mt-16 z-30 container rounded-xl shadow-xl mx-auto hidden md:block">
      <div className="grid grid-cols-4 divide-x divide-primary-400/30">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center text-white p-4"
          >
            <stat.icon className="w-8 h-8 mb-3 text-secondary" />
            <h3 className="text-4xl font-bold mb-1">{stat.value}</h3>
            <p className="text-primary-100 text-sm font-medium uppercase tracking-wide">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
