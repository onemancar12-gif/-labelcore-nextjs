"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface UseCase {
  title: string;
  description: string;
  recommendedTier: "gold" | "hybrid" | "dataset";
  tierLabel: string;
}

const useCases: UseCase[] = [
  {
    title: "FDA Submission",
    description: "Medical device approval requires the highest annotation standards with full documentation and board-certified specialist review.",
    recommendedTier: "gold",
    tierLabel: "→ Gold Standard Tier",
  },
  {
    title: "Diagnostic AI Development",
    description: "Building diagnostic tools needs high accuracy at scale. Hybrid tier delivers physician-grade quality with AI efficiency.",
    recommendedTier: "hybrid",
    tierLabel: "→ Hybrid Tier",
  },
  {
    title: "Clinical Trials",
    description: "Trial endpoints and biomarker identification demand expert annotations with regulatory audit trails and consensus review.",
    recommendedTier: "gold",
    tierLabel: "→ Gold Standard Tier",
  },
  {
    title: "Research Projects",
    description: "Academic research and proof-of-concept projects can start immediately with pre-labeled, open source medical datasets.",
    recommendedTier: "dataset",
    tierLabel: "→ Dataset Tier",
  },
  {
    title: "Surgery AI Training",
    description: "Surgical video annotation requires expert surgeon review with specialized knowledge. Custom workflows for complex procedures.",
    recommendedTier: "gold",
    tierLabel: "→ Gold Standard Tier",
  },
  {
    title: "Health Tech Products",
    description: "Consumer health apps need quality annotations at startup budgets. Hybrid tier scales from MVP to production.",
    recommendedTier: "hybrid",
    tierLabel: "→ Hybrid Tier",
  },
];

export function UseCases() {
  const getBadgeStyle = (tier: UseCase["recommendedTier"]) => {
    switch (tier) {
      case "gold":
        return "bg-orange-100 text-orange-700 hover:bg-orange-200";
      case "hybrid":
        return "bg-blue-100 text-blue-700 hover:bg-blue-200";
      case "dataset":
        return "bg-gray-100 text-gray-700 hover:bg-gray-200";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <section className="py-25 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Solutions by Use Case</span>
          <h2 className="section-title">Match your tier to your needs</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                className="bg-white p-8 rounded-xl border-2 border-gray-200 h-full transition-all duration-300 hover:border-blue-600"
                whileHover={{ 
                  y: -4,
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)"
                }}
              >
                <h3 className="text-xl font-bold text-black mb-3">
                  {useCase.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {useCase.description}
                </p>
                
                <Badge 
                  className={`text-xs font-bold transition-colors ${getBadgeStyle(useCase.recommendedTier)}`}
                >
                  {useCase.tierLabel}
                </Badge>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}