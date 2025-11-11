"use client";

import { motion } from "framer-motion";
import { StatsCounter } from "./StatsCounter";

export function WhoWeAre() {
  return (
    <section id="who" className="py-25 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Who We Are</span>
          <h2 className="section-title">Building the future of medical AI</h2>
          <p className="section-subtitle">
            We connect certified physicians with healthcare enterprises that need world-class medical data annotation
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-lg text-gray-700 leading-relaxed"
          >
            <p>
              LabelCore is the first self-learning annotation system for medical AI. We've built a three-layer 
              intelligence system where certified physicians annotate, AI validates, and RLHF handles edge cases 
              for continuous improvement.
            </p>
            
            <p>
              Our annotators are NOT anonymous crowd workers. Many are licensed physicians, while others are 
              carefully vetted medical professionals referred into our network through trusted channels. Each 
              undergoes rigorous verification and specialized training to ensure the highest quality and clinical accuracy.
            </p>
            
            <p>
              From startups to Fortune 500 healthcare enterprises, we power medical AI with production-grade 
              datasets that meet FDA standards and scale to millions of annotations.
            </p>
          </motion.div>

          <StatsCounter />
        </div>
      </div>
    </section>
  );
}