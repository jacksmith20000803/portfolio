"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { bootProfile } from "@/lib/boot-profile"
import {
  BootPowerButton,
} from "@/components/boot/boot-hardware"
import { BootSophisticatedLight } from "@/components/boot/boot-sophisticated-light"

type Phase =
  | "ambient"
  | "power-press"
  | "power-on"
  | "terminal"
  | "radiance"
  | "warp"
  | "done"

const SESSION_KEY = "portfolio-boot-seen"

const TERMINAL_LINES = [
  "",
  `NAME:     ${bootProfile.name}`,
  `ROLE:     ${bootProfile.role}`,
  `EMAIL:    ${bootProfile.email}`,
  `LOCATION: ${bootProfile.location}`,
  "",
  `> ${bootProfile.tagline}`,
  "> CONNECTION ESTABLISHED.",
] as const

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  return reduced
}

function useTypewriter(
  lines: readonly string[],
  active: boolean,
  charMs = 28,
  linePauseMs = 120,
) {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!active) return
    setLineIndex(0)
    setCharIndex(0)
    setDone(false)
  }, [active])

  useEffect(() => {
    if (!active || done) return

    const line = lines[lineIndex] ?? ""
    if (charIndex < line.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), charMs)
      return () => clearTimeout(t)
    }

    if (lineIndex < lines.length - 1) {
      const t = setTimeout(() => {
        setLineIndex((i) => i + 1)
        setCharIndex(0)
      }, linePauseMs)
      return () => clearTimeout(t)
    }

    const t = setTimeout(() => setDone(true), linePauseMs + 200)
    return () => clearTimeout(t)
  }, [active, charIndex, charMs, done, lineIndex, linePauseMs, lines])

  const visibleLines = useMemo(() => {
    return lines.map((line, i) => {
      if (i < lineIndex) return line
      if (i === lineIndex) return line.slice(0, charIndex)
      return ""
    })
  }, [charIndex, lineIndex, lines])

  const showPhoto = lineIndex >= 1

  return { visibleLines, done, showPhoto, isTyping: active && !done }
}

export function LoadingScreen() {
  const reducedMotion = useReducedMotion()
  const [skipIntro, setSkipIntro] = useState<boolean | null>(null)
  const [phase, setPhase] = useState<Phase>("ambient")
  const [photoError, setPhotoError] = useState(false)
  const [powerPressed, setPowerPressed] = useState(false)

  const terminalActive = phase === "terminal"
  const { visibleLines, done: typingDone, showPhoto, isTyping } = useTypewriter(
    TERMINAL_LINES,
    terminalActive,
    reducedMotion ? 4 : 28,
    reducedMotion ? 20 : 140,
  )

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY)
    setSkipIntro(seen === "1")
  }, [])

  useEffect(() => {
    if (skipIntro !== false || phase === "done") return
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [phase, skipIntro])

  useEffect(() => {
    if (skipIntro !== false) return

    if (reducedMotion) {
      const t = setTimeout(() => {
        sessionStorage.setItem(SESSION_KEY, "1")
        setPhase("done")
      }, 400)
      return () => clearTimeout(t)
    }

    const timers: ReturnType<typeof setTimeout>[] = []

    timers.push(setTimeout(() => setPhase("power-press"), 700))
    timers.push(setTimeout(() => setPhase("power-on"), 1600))
    timers.push(setTimeout(() => setPhase("terminal"), 2600))
    timers.push(
      setTimeout(() => {
        setPhase((p) => (p === "terminal" ? "radiance" : p))
      }, 14000),
    )

    return () => timers.forEach(clearTimeout)
  }, [reducedMotion, skipIntro])

  useEffect(() => {
    if (phase !== "power-press") return
    const press = setTimeout(() => setPowerPressed(true), 350)
    const release = setTimeout(() => setPowerPressed(false), 700)
    return () => {
      clearTimeout(press)
      clearTimeout(release)
    }
  }, [phase])

  useEffect(() => {
    if (skipIntro !== false || phase !== "terminal" || !typingDone) return
    const t = setTimeout(() => setPhase("radiance"), 900)
    return () => clearTimeout(t)
  }, [phase, skipIntro, typingDone])

  useEffect(() => {
    if (phase !== "radiance") return
    const t = setTimeout(() => setPhase("warp"), reducedMotion ? 120 : 1400)
    return () => clearTimeout(t)
  }, [phase, reducedMotion])

  useEffect(() => {
    if (phase !== "warp") return
    const t = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1")
      setPhase("done")
    }, reducedMotion ? 200 : 1100)
    return () => clearTimeout(t)
  }, [phase, reducedMotion])

  const handleSkip = useCallback(() => {
    sessionStorage.setItem(SESSION_KEY, "1")
    setPhase("done")
  }, [])

  useEffect(() => {
    if (skipIntro !== false || phase !== "terminal" || !typingDone) return
    const onKey = () => setPhase("radiance")
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [phase, skipIntro, typingDone])

  if (skipIntro === null || skipIntro || phase === "done") {
    return null
  }

  const screenOn = phase !== "ambient" && phase !== "power-press"
  const showTerminal = phase === "terminal"
  const isRadiance = phase === "radiance"
  const isWarping = phase === "warp"

  return (
    <AnimatePresence>
      <motion.div
        key="boot-overlay"
        className="fixed inset-0 z-[200] overflow-hidden select-none"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        role="dialog"
        aria-label="Site introduction"
        aria-busy={!isWarping && !isRadiance}
      >
        <div className="absolute inset-0 site-bg-base opacity-90" />
        <div className="boot-ambient-aurora absolute -left-[10%] top-[5%] h-[45%] w-[50%] bg-[radial-gradient(circle,oklch(0.55_0.24_310/0.5),transparent_70%)]" />
        <div className="boot-ambient-aurora absolute -right-[5%] bottom-[20%] h-[40%] w-[45%] bg-[radial-gradient(circle,oklch(0.5_0.2_200/0.45),transparent_70%)]" />
        <div className="absolute inset-0 boot-vignette" />
        <motion.div
          className="absolute inset-0 boot-desk-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: screenOn || isRadiance ? 1 : 0.3 }}
          transition={{ duration: isRadiance ? 0.6 : 1.2 }}
        />

        {isWarping && (
          <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className="boot-warp-streak absolute left-1/2 top-1/2 w-px origin-center"
                style={{
                  height: "120vh",
                  background:
                    "linear-gradient(180deg, transparent, oklch(0.72 0.22 310 / 0.9), oklch(0.95 0.02 270 / 0.6), transparent)",
                  transform: `translate(-50%, -50%) rotate(${i * 22.5}deg)`,
                  animationDelay: `${i * 0.02}s`,
                }}
              />
            ))}
          </div>
        )}

        <motion.div
          className="absolute inset-0 z-40 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: isWarping ? [0, 0, 0.85, 1] : 0 }}
          transition={{ duration: 0.9, times: [0, 0.5, 0.85, 1] }}
          style={{
            background:
              "radial-gradient(circle at 50% 48%, oklch(0.98 0.02 270), oklch(0.72 0.22 310 / 0.6) 35%, transparent 70%)",
          }}
        />

        <motion.div
          className="relative flex h-full w-full flex-col items-center justify-center px-3 py-6 sm:px-4"
          animate={
            isWarping
              ? {
                  scale: [1, 1.02, 24],
                  opacity: [1, 1, 0],
                  filter: ["blur(0px)", "blur(0px)", "blur(12px)"],
                }
              : { scale: 1, opacity: 1, filter: "blur(0px)" }
          }
          transition={{
            duration: isWarping ? 1 : 0.3,
            ease: [0.65, 0, 0.35, 1],
          }}
          style={{ transformOrigin: "50% 42%" }}
        >
          <div className="relative w-full max-w-3xl" style={{ perspective: 1200 }}>
            <motion.div
              className="relative rounded-2xl border border-[oklch(0.35_0.08_280)] bg-[oklch(0.1_0.03_280)] p-3 shadow-2xl"
              initial={{ opacity: 0.6, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                boxShadow: screenOn
                  ? "0 25px 80px oklch(0 0 0 / 0.8), 0 0 60px oklch(0.45 0.15 310 / 0.2)"
                  : "0 25px 80px oklch(0 0 0 / 0.9)",
              }}
              transition={{ duration: 0.8 }}
            >
              <div className="rounded-xl border border-[oklch(0.38_0.09_285)] bg-[oklch(0.09_0.03_285)] p-2">
                <motion.div
                  className={`relative aspect-[16/10] overflow-hidden rounded-lg boot-modern-screen ${screenOn ? "boot-screen-glow" : ""} ${isRadiance ? "overflow-visible" : ""}`}
                  initial={{ opacity: 0.02 }}
                  animate={{
                    opacity: screenOn ? 1 : 0.03,
                    scale: phase === "power-on" ? [0.98, 1.01, 1] : isRadiance ? [1, 1.02, 1] : 1,
                    boxShadow: isRadiance
                      ? [
                          "0 0 0 oklch(0.72 0.22 310 / 0)",
                          "0 0 80px oklch(0.72 0.22 310 / 0.5), 0 0 120px oklch(0.7 0.2 200 / 0.3)",
                          "0 0 100px oklch(0.72 0.22 310 / 0.4)",
                        ]
                      : undefined,
                  }}
                  transition={{
                    opacity: { duration: phase === "power-on" ? 0.6 : 0.3 },
                    scale: { duration: 0.5 },
                  }}
                >
                  {phase === "power-on" && (
                    <motion.div
                      className="absolute inset-0 z-20 bg-[oklch(0.92_0.06_250/0.45)]"
                      initial={{ opacity: 0.9 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                    />
                  )}

                  <div
                    className={`absolute inset-0 boot-screen-reflections z-10 ${screenOn ? "boot-flicker" : ""}`}
                  />

                  {isRadiance && <BootSophisticatedLight />}

                  <AnimatePresence>
                    {showTerminal && !isRadiance && (
                      <motion.div
                        className="absolute inset-0 z-[5] flex min-h-0 flex-col p-4 font-mono text-[11px] leading-relaxed sm:p-5 sm:text-xs md:text-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <motion.div
                          className="mb-4 flex flex-col items-center justify-center gap-3 text-center"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{
                            opacity: showPhoto ? 1 : 0,
                            y: showPhoto ? 0 : 6,
                          }}
                          transition={{ duration: 0.35 }}
                        >
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[oklch(0.72_0.18_310/0.5)] bg-[oklch(0.16_0.06_285)] shadow-[0_0_25px_oklch(0.72_0.2_310/0.35)] sm:h-24 sm:w-24">
                            {!photoError ? (
                              <Image
                                src={bootProfile.photoSrc}
                                alt={bootProfile.name}
                                fill
                                className="object-cover contrast-110 saturate-110"
                                sizes="96px"
                                priority
                                onError={() => setPhotoError(true)}
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[oklch(0.28_0.08_310)] to-[oklch(0.18_0.05_200)] text-sm font-bold text-[oklch(0.9_0.02_270)]">
                                {bootProfile.initials}
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 text-[oklch(0.8_0.12_210)]">
                            <span className="text-[oklch(0.55_0.12_145)]">[</span>
                            USER_PROFILE
                            <span className="text-[oklch(0.55_0.12_145)]">]</span>
                            <div className="mt-1 text-lg font-semibold tracking-wide text-[oklch(0.95_0.02_270)] sm:text-xl">
                              {bootProfile.name}
                            </div>
                          </div>
                        </motion.div>

                        <div className="flex-1 min-h-0 space-y-1 pr-1 text-[oklch(0.78_0.09_220)]">
                          {visibleLines.map((line, i) => (
                            <div key={i} className="whitespace-pre-wrap break-words">
                              {line || "\u00A0"}
                            </div>
                          ))}
                          {isTyping && (
                            <span className="boot-cursor inline-block h-[1em] w-[0.55em] translate-y-[2px] bg-[oklch(0.65_0.16_145)]" />
                          )}
                        </div>

                        {/* {typingDone && (
                          <motion.p
                            className="mt-2 text-[10px] text-[oklch(0.65_0.1_220)] sm:text-[11px]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.2, repeat: Infinity }}
                          >
                            Press any key to enter...
                          </motion.p>
                        )} */}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!screenOn && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="h-1 w-1 rounded-full bg-[oklch(0.35_0.05_145)]"
                        animate={{ opacity: [0.2, 0.6, 0.2] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                  )}
                </motion.div>
              </div>

              <div className="relative mt-3 flex justify-center">
                <BootPowerButton pressed={powerPressed} />
              </div>

              <div className="mx-auto mt-2 h-2 w-40 rounded-b-xl bg-[oklch(0.18_0.04_285)]" />
              <div className="mx-auto mt-1 h-1 w-56 rounded-full bg-[oklch(0.12_0.03_285)]" />
            </motion.div>
          </div>
        </motion.div>

        <button
          type="button"
          onClick={handleSkip}
          className="absolute bottom-6 right-6 z-50 rounded-lg border border-[oklch(0.35_0.04_275/0.6)] bg-[oklch(0.08_0.02_275/0.8)] px-3 py-1.5 font-mono text-[10px] text-[oklch(0.55_0.06_270)] backdrop-blur-sm transition-colors hover:border-[oklch(0.55_0.12_310/0.5)] hover:text-[oklch(0.8_0.04_270)] sm:text-xs"
        >
          Skip intro
        </button>
      </motion.div>
    </AnimatePresence>
  )
}
