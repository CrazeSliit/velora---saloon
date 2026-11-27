"use client";

import { motion, useReducedMotion } from "motion/react";
import { easing } from "@/lib/motion";

/**
 * 12. Confirmation: short loop of the client walking out of the salon with new
 * (balayage) hair, and a check mark drawn in Rose Clay.
 */
export function ConfirmationScene({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const walk = reduce
    ? { x: 150 }
    : { x: [0, 150, 150], opacity: [0, 1, 0] };
  return (
    <svg viewBox="0 0 360 220" className={className} role="img" aria-label="A client walks out of the salon with fresh balayage hair. Booking confirmed.">
      <defs>
        <linearGradient id="vl-confirm-hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A1F22" />
          <stop offset="0.45" stopColor="#6B4433" />
          <stop offset="1" stopColor="#D8B27A" />
        </linearGradient>
        <radialGradient id="vl-confirm-glow">
          <stop offset="0" stopColor="#F2C98A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F2C98A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* ground */}
      <path d="M10 190H350" stroke="var(--line)" strokeWidth="1.5" />
      <ellipse cx="70" cy="190" rx="60" ry="10" fill="url(#vl-confirm-glow)" />
      {/* doorway */}
      <path d="M30 190V80a40 40 0 0 1 80 0v110" fill="#F6E3BF" stroke="#1E1A1D" strokeWidth="1.5" />
      <path d="M22 190V78a48 48 0 0 1 96 0v112" fill="none" stroke="#1E1A1D" strokeWidth="5" />
      <path d="M40 60c8-10 52-10 60 0" fill="none" stroke="#C9A66B" strokeWidth="1.2" strokeDasharray="3 4" />
      <text x="70" y="30" textAnchor="middle" fontFamily="var(--font-fraunces), Georgia, serif" fontSize="13" letterSpacing="3" fill="currentColor">
        VELORA
      </text>
      {/* client */}
      <motion.g
        initial={{ x: 0, opacity: reduce ? 1 : 0 }}
        animate={walk}
        transition={reduce ? { duration: 0 } : { duration: 3.6, times: [0, 0.75, 1], ease: "linear", repeat: Infinity, repeatDelay: 0.4 }}
      >
        <g transform="translate(70 190)">
          <motion.g animate={reduce ? undefined : { y: [0, -2, 0] }} transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}>
            <ellipse cx="0" cy="0" rx="11" ry="3" fill="#1E1A1D" opacity="0.15" />
            <motion.rect x="-6" y="-24" width="5" height="24" rx="2.5" fill="#1E1A1D" animate={reduce ? undefined : { rotate: [12, -12, 12] }} style={{ originX: "50%", originY: "0%" }} transition={{ duration: 0.9, repeat: Infinity }} />
            <motion.rect x="1" y="-24" width="5" height="24" rx="2.5" fill="#1E1A1D" animate={reduce ? undefined : { rotate: [-12, 12, -12] }} style={{ originX: "50%", originY: "0%" }} transition={{ duration: 0.9, repeat: Infinity }} />
            <path d="M-11-20 L-8-48 Q0-53 8-48 L11-20 Z" fill="#9BAE9A" stroke="#1E1A1D" strokeWidth="1.5" strokeLinejoin="round" />
            <rect x="-2.5" y="-56" width="5" height="7" fill="#A8735A" />
            <circle cx="0" cy="-63" r="8.5" fill="#A8735A" stroke="#1E1A1D" strokeWidth="1.5" />
            <path d="M-9.2-62 Q-10-75 0-74 Q10-75 9.2-62 L10.5-43 Q5.5-40 4.5-46 L5.8-62 Q0-67-5.8-62 L-4.5-46 Q-5.5-40-10.5-43 Z" fill="url(#vl-confirm-hair)" stroke="#1E1A1D" strokeWidth="1.2" />
          </motion.g>
        </g>
      </motion.g>
      {/* check mark */}
      <g transform="translate(286 92)">
        <motion.circle
          r="40"
          fill="none"
          stroke="#C98B7A"
          strokeWidth="3"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, ease: easing.standard, delay: 0.2 }}
          style={{ rotate: -90 }}
        />
        <motion.path
          d="M-16 1 L-4 13 L18 -11"
          fill="none"
          stroke="#C98B7A"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease: easing.standard, delay: 0.85 }}
        />
      </g>
    </svg>
  );
}
