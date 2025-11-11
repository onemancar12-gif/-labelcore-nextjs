"use client";

import { motion } from "framer-motion";

interface RobotProps {
  type: "gold" | "hybrid" | "dataset";
  className?: string;
}

export function Robot({ type, className = "" }: RobotProps) {
  const getRobotSVG = () => {
    switch (type) {
      case "gold":
        return (
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className={className}>
            <defs>
              <linearGradient id="goldRobot" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#FFD700", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#FFA500", stopOpacity: 1 }} />
              </linearGradient>
              <filter id="shadowGold">
                <feDropShadow dx="0" dy="6" stdDeviation="4" floodOpacity="0.3" />
              </filter>
            </defs>
            <ellipse cx="60" cy="105" rx="30" ry="6" fill="#1F2937" opacity="0.2" />
            <rect x="45" y="70" width="30" height="30" rx="6" fill="url(#goldRobot)" filter="url(#shadowGold)" />
            <circle cx="60" cy="42" r="20" fill="url(#goldRobot)" filter="url(#shadowGold)" />
            <circle cx="52" cy="40" r="5" fill="white" />
            <circle cx="68" cy="40" r="5" fill="white" />
            <circle cx="53" cy="41" r="2.5" fill="#1F2937" />
            <circle cx="69" cy="41" r="2.5" fill="#1F2937" />
            <line x1="60" y1="22" x2="60" y2="12" stroke="url(#goldRobot)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="8" r="4" fill="#FFD700" />
            <rect x="32" y="75" width="12" height="20" rx="6" fill="url(#goldRobot)" filter="url(#shadowGold)" />
            <rect x="76" y="75" width="12" height="20" rx="6" fill="url(#goldRobot)" filter="url(#shadowGold)" />
            <path d="M 52 50 Q 60 54 68 50" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        );

      case "hybrid":
        return (
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className={className}>
            <defs>
              <linearGradient id="blueRobot" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#0066FF", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#0052CC", stopOpacity: 1 }} />
              </linearGradient>
              <filter id="shadowBlue">
                <feDropShadow dx="0" dy="6" stdDeviation="4" floodOpacity="0.3" />
              </filter>
            </defs>
            <ellipse cx="60" cy="108" rx="32" ry="7" fill="#1F2937" opacity="0.2" />
            <ellipse cx="60" cy="80" rx="28" ry="22" fill="url(#blueRobot)" filter="url(#shadowBlue)" />
            <circle cx="60" cy="38" r="18" fill="url(#blueRobot)" filter="url(#shadowBlue)" />
            <circle cx="54" cy="36" r="4" fill="white" />
            <circle cx="66" cy="36" r="4" fill="white" />
            <circle cx="55" cy="37" r="2" fill="#1F2937" />
            <circle cx="67" cy="37" r="2" fill="#1F2937" />
            <path d="M 52 44 Q 60 48 68 44" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
            <line x1="60" y1="20" x2="60" y2="10" stroke="url(#blueRobot)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="6" r="3.5" fill="#0066FF" />
            <ellipse cx="38" cy="75" rx="8" ry="18" fill="url(#blueRobot)" filter="url(#shadowBlue)" />
            <ellipse cx="82" cy="75" rx="8" ry="18" fill="url(#blueRobot)" filter="url(#shadowBlue)" />
            <rect x="52" y="72" width="16" height="14" rx="4" fill="white" opacity="0.3" />
            <circle cx="60" cy="79" r="3" fill="white" opacity="0.5" />
          </svg>
        );

      case "dataset":
        return (
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className={className}>
            <defs>
              <filter id="shadowGray">
                <feDropShadow dx="0" dy="6" stdDeviation="4" floodOpacity="0.2" />
              </filter>
            </defs>
            <ellipse cx="60" cy="105" rx="28" ry="6" fill="#1F2937" opacity="0.2" />
            <rect x="47" y="72" width="26" height="28" rx="5" fill="#6B7280" filter="url(#shadowGray)" />
            <circle cx="60" cy="44" r="18" fill="#6B7280" filter="url(#shadowGray)" />
            <circle cx="53" cy="42" r="4" fill="white" />
            <circle cx="67" cy="42" r="4" fill="white" />
            <circle cx="54" cy="43" r="2" fill="#1F2937" />
            <circle cx="68" cy="43" r="2" fill="#1F2937" />
            <line x1="60" y1="26" x2="60" y2="16" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="12" r="3" fill="#9CA3AF" />
            <rect x="36" y="77" width="10" height="18" rx="5" fill="#6B7280" filter="url(#shadowGray)" />
            <rect x="74" y="77" width="10" height="18" rx="5" fill="#6B7280" filter="url(#shadowGray)" />
            <rect x="35" y="85" width="16" height="18" rx="2" fill="white" stroke="#E5E7EB" strokeWidth="1.5" />
            <line x1="38" y1="90" x2="48" y2="90" stroke="#6B7280" strokeWidth="1.5" />
            <line x1="38" y1="95" x2="48" y2="95" stroke="#E5E7EB" strokeWidth="1.5" />
            <line x1="38" y1="99" x2="45" y2="99" stroke="#E5E7EB" strokeWidth="1.5" />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      className="w-30 h-30 mx-auto mb-6 flex items-center justify-center"
      whileHover={{ 
        scale: 1.1,
        rotateY: 15,
      }}
      animate={{ 
        y: [0, -10, 0],
      }}
      transition={{ 
        y: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        },
        scale: {
          duration: 0.3,
        },
        rotateY: {
          duration: 0.3,
        }
      }}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {getRobotSVG()}
    </motion.div>
  );
}