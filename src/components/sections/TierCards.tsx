"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Robot } from "./Robots";

interface TierCard {
  id: string;
  type: "gold" | "hybrid" | "dataset";
  badge: string;
  title: string;
  tagline: string;
  accuracy: string;
  features: string[];
  priceNote: string;
  ctaText: string;
  ctaLink: string;
  featured?: boolean;
}

const tierData: TierCard[] = [
  {
    id: "gold",
    type: "gold",
    badge: "Gold Standard",
    title: "Human Expert",
    tagline: "100% certified physician annotations. FDA-ready. Zero compromise.",
    accuracy: "99%",
    features: [
      "Licensed physicians only",
      "Multi-expert consensus",
      "FDA 510(k) ready",
      "Full audit trails",
      "Regulatory documentation",
      "Board-certified specialists"
    ],
    priceNote: "Best for: FDA submissions, clinical trials",
    ctaText: "Learn More",
    ctaLink: "https://labelcoreai1.zohobookings.com/#/labelcoreai",
    featured: true,
  },
  {
    id: "hybrid",
    type: "hybrid",
    badge: "Recommended",
    title: "Hybrid Intelligence",
    tagline: "AI + physician RLHF. High accuracy at scale. Most cost-effective.",
    accuracy: "93%",
    features: [
      "AI pre-annotation + physician review",
      "RLHF continuous improvement",
      "90%+ accuracy guaranteed",
      "10x faster than manual",
      "Quality monitoring",
      "Edge case escalation"
    ],
    priceNote: "Best for: Model training, diagnostics",
    ctaText: "Learn More",
    ctaLink: "https://labelcoreai1.zohobookings.com/#/labelcoreai",
    featured: true,
  },
  {
    id: "dataset",
    type: "dataset",
    badge: "Budget",
    title: "Ready Datasets",
    tagline: "Pre-labeled open source datasets. Instant access. Get started today.",
    accuracy: "85%",
    features: [
      "50,000+ chest X-rays",
      "CT scan collections",
      "Pathology slides",
      "ECG/EEG datasets",
      "Instant download",
      "Commercial license included"
    ],
    priceNote: "Best for: Research, proof of concept",
    ctaText: "Explore Datasets",
    ctaLink: "https://labelcoreai1.zohobookings.com/#/labelcoreai",
  },
];

export function TierCards() {
  return (
    <section id="tiers" className="py-25 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Three Tiers, One Platform</span>
          <h2 className="section-title">Choose your accuracy level</h2>
          <p className="section-subtitle">
            From cost-sensitive startups to FDA-submission enterprises. We scale with you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {tierData.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card 
                className={`relative h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border-2 ${
                  tier.featured 
                    ? 'border-blue-600 bg-gradient-to-b from-white to-blue-50/30' 
                    : 'border-gray-200 hover:border-blue-600'
                }`}
              >
                <CardContent className="p-10 flex flex-col h-full">
                  {/* Robot */}
                  <Robot type={tier.type} />

                  {/* Badge */}
                  <Badge 
                    className={`mb-5 self-start text-xs font-bold tracking-wide uppercase ${
                      tier.type === 'gold' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black' :
                      tier.type === 'hybrid' ? 'bg-blue-600 text-white' :
                      'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {tier.badge}
                  </Badge>

                  {/* Title */}
                  <h3 className="text-2xl lg:text-3xl font-black text-black mb-3">
                    {tier.title}
                  </h3>

                  {/* Tagline */}
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {tier.tagline}
                  </p>

                  {/* Accuracy */}
                  <motion.div 
                    className={`text-center p-6 rounded-xl mb-6 ${
                      tier.featured ? 'bg-white/80' : 'bg-white'
                    } border border-gray-100`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="block text-4xl lg:text-5xl font-black text-blue-600 leading-none mb-1">
                      {tier.accuracy}
                    </span>
                    <span className="text-sm text-gray-600 font-semibold">
                      Accuracy
                    </span>
                  </motion.div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-grow">
                    {tier.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.1 }}
                        className="flex items-center text-gray-700"
                      >
                        <span className="text-blue-600 font-bold text-lg mr-3">✓</span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Price Note */}
                  <div className="pt-5 border-t border-gray-200 mb-6">
                    <p className="text-sm text-gray-600 font-semibold">
                      {tier.priceNote}
                    </p>
                  </div>
                </CardContent>

                <CardFooter className="p-10 pt-0">
                  <Button
                    asChild
                    className={`w-full py-4 font-semibold transition-all duration-200 ${
                      tier.featured 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                        : 'bg-black hover:bg-gray-900 text-white'
                    } hover:-translate-y-0.5 hover:shadow-lg`}
                  >
                    <a href={tier.ctaLink}>
                      {tier.ctaText}
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}