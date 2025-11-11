"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  UserPlus, 
  Target, 
  Grid3X3, 
  Activity, 
  Eye, 
  Zap 
} from "lucide-react";

interface Dataset {
  icon: React.ReactNode;
  title: string;
  size: string;
  tags: string[];
}

const datasets: Dataset[] = [
  {
    icon: <UserPlus className="w-6 h-6 text-white" />,
    title: "Chest X-Ray Collection",
    size: "50,000 images",
    tags: ["Pneumonia", "COVID-19", "Normal"],
  },
  {
    icon: <Target className="w-6 h-6 text-white" />,
    title: "CT Scan Dataset",
    size: "25,000 scans",
    tags: ["Brain", "Lung", "Abdomen"],
  },
  {
    icon: <Grid3X3 className="w-6 h-6 text-white" />,
    title: "Pathology Slides",
    size: "100,000 slides",
    tags: ["Cancer", "H&E"],
  },
  {
    icon: <Activity className="w-6 h-6 text-white" />,
    title: "ECG/EKG Signals",
    size: "500,000 recordings",
    tags: ["Arrhythmia", "Normal"],
  },
  {
    icon: <Eye className="w-6 h-6 text-white" />,
    title: "Retinal Images",
    size: "35,000 images",
    tags: ["Diabetic Retinopathy"],
  },
  {
    icon: <Zap className="w-6 h-6 text-white" />,
    title: "Skin Lesion Dataset",
    size: "40,000 images",
    tags: ["Melanoma", "Benign"],
  },
];

export function Datasets() {
  return (
    <section id="datasets" className="py-25 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Ready-to-Use Datasets</span>
          <h2 className="section-title">Start training immediately</h2>
          <p className="section-subtitle">
            Pre-labeled, quality-verified medical datasets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {datasets.map((dataset, index) => (
            <motion.div
              key={dataset.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                className="bg-gray-50 p-8 rounded-xl border-2 border-gray-200 h-full flex flex-col text-center transition-all duration-300 hover:bg-white hover:border-blue-600"
                whileHover={{ 
                  y: -4,
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)"
                }}
              >
                {/* Header with Icon and Title */}
                <div className="flex flex-col items-center gap-3 mb-3">
                  <motion.div
                    className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {dataset.icon}
                  </motion.div>
                  
                  <h4 className="text-lg font-bold text-black">
                    {dataset.title}
                  </h4>
                </div>

                <div className="text-sm text-gray-600 mb-4">
                  {dataset.size}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {dataset.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            asChild
            size="lg"
            className="btn-primary"
          >
            <a href="https://labelcoreai1.zohobookings.com/#/labelcoreai">
              Book a Demo
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}