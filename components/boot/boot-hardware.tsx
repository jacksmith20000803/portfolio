"use client"

import { motion } from "framer-motion"

export function BootKeyboard({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 -40 420 160"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      style={{ overflow: "visible" }}
    >
      <path
        d="M210 20 C210 -10 210 -30 210 -40"
        stroke="oklch(0.42 0.06 285)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M210 -40 C210 -50 195 -58 180 -58"
        stroke="oklch(0.42 0.06 285)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="4" y="20" width="412" height="88" rx="14" fill="oklch(0.14 0.02 280)" stroke="oklch(0.42 0.06 285)" strokeWidth="2" />
      <rect x="14" y="32" width="392" height="64" rx="8" fill="oklch(0.1 0.015 275)" />
      {Array.from({ length: 48 }).map((_, i) => {
        const col = i % 16
        const row = Math.floor(i / 16)
        return (
          <rect
            key={i}
            x={20 + col * 24}
            y={36 + row * 14}
            width="20"
            height="9"
            rx="2"
            fill="oklch(0.28 0.04 285)"
          />
        )
      })}
      <rect x="120" y="78" width="180" height="12" rx="3" fill="oklch(0.32 0.05 290)" />
    </svg>
  )
}

export function BootMouse({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 -28 72 138"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      style={{ overflow: "visible" }}
    >
      <path
        d="M36 20 C36 -2 36 -18 36 -28"
        stroke="oklch(0.42 0.06 285)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M36 -28 C36 -34 44 -40 52 -40"
        stroke="oklch(0.42 0.06 285)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M36 8C20 8 10 22 10 42V68C10 88 20 102 36 102C52 102 62 88 62 68V42C62 22 52 8 36 8Z"
        fill="oklch(0.14 0.02 280)"
        stroke="oklch(0.42 0.06 285)"
        strokeWidth="2"
      />
      <path d="M36 8V54" stroke="oklch(0.35 0.05 285)" strokeWidth="1.5" />
      <rect x="28" y="18" width="16" height="22" rx="6" fill="oklch(0.22 0.03 285)" />
      <ellipse cx="36" cy="88" rx="18" ry="6" fill="oklch(0.08 0.01 275)" />
    </svg>
  )
}

export function BootPowerButton({
  pressed,
  className = "",
}: {
  pressed: boolean
  className?: string
}) {
  return (
    <motion.div
      className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-[oklch(0.45_0.08_285)] bg-[oklch(0.12_0.03_280)] shadow-inner ${className}`}
      animate={{
        scale: pressed ? 0.88 : 1,
        boxShadow: pressed
          ? "inset 0 2px 8px oklch(0 0 0 / 0.5), 0 0 16px oklch(0.65 0.2 145 / 0.6)"
          : "inset 0 1px 4px oklch(0 0 0 / 0.4)",
      }}
      transition={{ duration: 0.15 }}
    >
      <motion.div
        className="h-2.5 w-2.5 rounded-full bg-[oklch(0.55_0.12_145)]"
        animate={{
          backgroundColor: pressed
            ? "oklch(0.75 0.22 145)"
            : "oklch(0.35 0.06 145)",
          boxShadow: pressed ? "0 0 12px oklch(0.7 0.22 145)" : "none",
        }}
      />
    </motion.div>
  )
}
