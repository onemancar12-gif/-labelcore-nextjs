"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  number: string;
  label: string;
}

const stats: StatItem[] = [
  { number: "500+", label: "Certified Physicians" },
  { number: "10M+", label: "Annotations Delivered" },
  { number: "99%", label: "Accuracy Rate" },
  { number: "50+", label: "Enterprise Clients" },
];

export function StatsCounter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isInView || !mounted) return;

    const intervals = stats.map((stat, index) => {
      const target = parseInt(stat.number.replace(/[^0-9]/g, ''));
      const increment = target / 60; // Animate over ~1 second (60 frames)
      let current = 0;

      return setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(intervals[index]);
        }
        setCounts(prev => {
          const newCounts = [...prev];
          newCounts[index] = Math.floor(current);
          return newCounts;
        });
      }, 16); // ~60fps
    });

    return () => intervals.forEach(clearInterval);
  }, [isInView, mounted]);

  const formatNumber = (num: number, original: string) => {
    if (original.includes('+')) return `${num}+`;
    if (original.includes('%')) return `${num}%`;
    if (original.includes('M')) return `${(num / 1000000).toFixed(1)}M+`;
    return num.toString();
  };

  if (!mounted) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-16">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-4xl md:text-5xl font-black text-blue-600 leading-none mb-2">
              0
            </div>
            <div className="text-sm text-gray-600 font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-16"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="text-center"
        >
          <motion.div
            className="text-4xl md:text-5xl font-black text-blue-600 leading-none mb-2"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ 
              type: "spring",
              stiffness: 100,
              delay: index * 0.1 + 0.5 
            }}
          >
            {isInView ? formatNumber(counts[index], stat.number) : "0"}
          </motion.div>
          <div className="text-sm text-gray-600 font-medium">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}