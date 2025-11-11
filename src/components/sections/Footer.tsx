"use client";

import { motion } from "framer-motion";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: "Gold Standard", href: "#tiers" },
      { label: "Hybrid Intelligence", href: "#tiers" },
      { label: "Ready Datasets", href: "#datasets" },
      { label: "Enterprise", href: "#enterprise" },
    ],
    company: [
      { label: "About Us", href: "#who" },
      { label: "For Physicians", href: "#physicians" },
      { label: "Contact", href: "mailto:tauqeer@labelcore.ai" },
    ],
    resources: [
      { label: "Book a Demo", href: "https://labelcoreai1.zohobookings.com/#/labelcoreai" },
      { label: "Support", href: "mailto:tauqeer@labelcore.ai" },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container py-15">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <svg width="32" height="32" viewBox="0 0 100 100">
                <path d="M50 10 L80 40 L50 70 L20 40 Z" fill="#1F2937"/>
                <path d="M50 15 L75 40 L50 65 L25 40 Z" fill="white"/>
                <path d="M50 25 L65 40 L50 55 L35 40 Z" fill="#0066FF" opacity="0.8"/>
                <circle cx="50" cy="40" r="6" fill="#0066FF"/>
              </svg>
              <span className="text-2xl font-black">LabelCore.ai</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Medical AI annotation platform. From gold standard physician annotations to AI-powered hybrid solutions.
            </p>
          </motion.div>

          {/* Product Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-sm font-bold uppercase tracking-wide text-white mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-sm font-bold uppercase tracking-wide text-white mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-sm font-bold uppercase tracking-wide text-white mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-gray-800 text-center"
        >
          <p className="text-sm text-gray-400">
            © {currentYear} LabelCore. Medical data annotation services. Boston, MA |{" "}
            <a 
              href="mailto:tauqeer@labelcore.ai" 
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              tauqeer@labelcore.ai
            </a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}