"use client";

import { stats } from "@/lib/constants";
import AnimatedCounter from "../shared/AnimatedCounter";

export default function TrustBar() {
  return (
    <section className="py-12 md:py-16 bg-primary/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
