"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted]);

  const logoVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.05 },
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
          : "bg-white/80 backdrop-blur-md border-b border-gray-200"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <div className="flex items-center justify-between py-5">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-3 text-2xl font-black text-black tracking-tight"
            variants={logoVariants}
            initial="initial"
            whileHover="hover"
          >
            <motion.svg
              width="32"
              height="32"
              viewBox="0 0 100 100"
              className="flex-shrink-0"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <path d="M50 10 L80 40 L50 70 L20 40 Z" fill="#1F2937" />
              <path d="M50 15 L75 40 L50 65 L25 40 Z" fill="white" />
              <path d="M50 25 L65 40 L50 55 L35 40 Z" fill="#0066FF" opacity="0.8" />
              <circle cx="50" cy="40" r="6" fill="#0066FF" />
            </motion.svg>
            <span>LabelCore.ai</span>
          </motion.a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { href: "#who", label: "About" },
              { href: "#solutions", label: "Solutions" },
              { href: "#tiers", label: "Products" },
              { href: "#datasets", label: "Datasets" },
            ].map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                whileHover={{ y: -2 }}
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </nav>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button
              asChild
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <a href="https://labelcoreai1.zohobookings.com/#/labelcoreai">
                Book a Demo
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}