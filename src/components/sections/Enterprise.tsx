"use client";

import { motion } from "framer-motion";
import { 
  Lock, 
  BarChart3, 
  Code2, 
  CheckSquare, 
  Clock, 
  Users 
} from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Lock className="w-6 h-6 text-white" />,
    title: "HIPAA Compliance",
    description: "SOC 2 Type II certified. Full BAA. Enterprise data security with encryption at rest and in transit.",
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-white" />,
    title: "Real-Time Dashboards",
    description: "Live quality metrics, annotation progress, and workforce performance. Complete visibility into your projects.",
  },
  {
    icon: <Code2 className="w-6 h-6 text-white" />,
    title: "API Integration",
    description: "RESTful API for seamless integration with your ML pipeline. Webhook support for real-time updates.",
  },
  {
    icon: <CheckSquare className="w-6 h-6 text-white" />,
    title: "Quality Assurance",
    description: "Multi-layer validation with inter-annotator agreement tracking. Guaranteed accuracy SLAs for every project.",
  },
  {
    icon: <Clock className="w-6 h-6 text-white" />,
    title: "Fast Turnaround",
    description: "Scale from 100 to 100,000 annotations instantly. 24/7 global workforce ensures rapid project completion.",
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    title: "Dedicated Support",
    description: "Enterprise customer success team, custom workflows, and white-glove onboarding for complex projects.",
  },
];

export function Enterprise() {
  return (
    <section id="enterprise" className="py-25 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Enterprise-Grade Platform</span>
          <h2 className="section-title">Scale across all tiers</h2>
          <p className="section-subtitle">
            From 100 to 100M annotations. Same infrastructure, same quality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                className="bg-white p-8 rounded-xl border-2 border-gray-200 h-full text-center transition-all duration-300 hover:border-blue-600"
                whileHover={{ 
                  y: -4,
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)"
                }}
              >
                {/* Icon */}
                <motion.div
                  className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {feature.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-black mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}