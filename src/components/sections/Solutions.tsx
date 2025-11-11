"use client";

import { motion } from "framer-motion";
import { 
  Grid3X3, 
  Clock, 
  Heart, 
  Eye, 
  FileText, 
  Box 
} from "lucide-react";

interface Solution {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const solutions: Solution[] = [
  {
    icon: <Grid3X3 className="w-8 h-8 text-white" />,
    title: "Medical Imaging",
    description: "Radiology, CT, MRI, X-ray, Ultrasound, PET scans, and Mammography annotation by subspecialty-trained physicians",
  },
  {
    icon: <Clock className="w-8 h-8 text-white" />,
    title: "Pathology & Histology",
    description: "Digital pathology, surgical pathology, cytopathology slides annotated by board-certified pathologists",
  },
  {
    icon: <Heart className="w-8 h-8 text-white" />,
    title: "Cardiology & Biosignals",
    description: "ECG/EKG interpretation, cardiac imaging, echocardiography, and vital signs monitoring analysis",
  },
  {
    icon: <Eye className="w-8 h-8 text-white" />,
    title: "Ophthalmology",
    description: "Retinal imaging, diabetic retinopathy screening, glaucoma detection, and OCT analysis by ophthalmologists",
  },
  {
    icon: <FileText className="w-8 h-8 text-white" />,
    title: "Clinical Text & EHR",
    description: "Clinical notes, radiology reports, discharge summaries, and ICD-10 coding extraction and structuring",
  },
  {
    icon: <Box className="w-8 h-8 text-white" />,
    title: "Custom Annotation",
    description: "Specialized workflows for surgical videos, dermatology, oncology, neurology, and emerging medical AI applications",
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="py-25 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">What We Do</span>
          <h2 className="section-title">Comprehensive medical data solutions</h2>
          <p className="section-subtitle">
            End-to-end annotation services across all medical specialties and data types
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <motion.div
                className="bg-white border-2 border-gray-200 rounded-2xl p-10 h-full transition-all duration-300 hover:border-blue-600 hover:shadow-2xl"
                whileHover={{ 
                  y: -8,
                  boxShadow: "0 20px 60px rgba(0, 102, 255, 0.1)"
                }}
              >
                {/* Icon */}
                <motion.div
                  className="w-15 h-15 bg-blue-600 rounded-xl flex items-center justify-center mb-6"
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 5
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {solution.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-xl lg:text-2xl font-bold text-black mb-3 group-hover:text-blue-600 transition-colors">
                  {solution.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {solution.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}