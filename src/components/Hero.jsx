import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { FiArrowUpRight, FiDownload } from "react-icons/fi"
import { FaGithub } from "react-icons/fa"

import heroBackground from "../assets/img/profile/profile-bg-5.webp"
import { profile } from "../data/site"

const MotionDiv = motion.div

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const currentRole = useMemo(
    () => profile.typedRoles[roleIndex % profile.typedRoles.length],
    [roleIndex]
  )

  useEffect(() => {
    const typingSpeed = isDeleting ? 45 : 95
    const pauseDelay = 1200

    const timeout = window.setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setIsDeleting(true)
        return
      }

      if (isDeleting && displayText === "") {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % profile.typedRoles.length)
        return
      }

      const nextText = isDeleting
        ? currentRole.slice(0, displayText.length - 1)
        : currentRole.slice(0, displayText.length + 1)

      setDisplayText(nextText)
    }, displayText === currentRole && !isDeleting ? pauseDelay : typingSpeed)

    return () => window.clearTimeout(timeout)
  }, [currentRole, displayText, isDeleting])

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-slate-950"
      style={{
        backgroundImage: imageLoaded ? `linear-gradient(110deg, rgba(2, 6, 23, 0.96) 0%, rgba(15, 23, 42, 0.88) 44%, rgba(15, 23, 42, 0.44) 100%), url(${heroBackground})` : 'linear-gradient(110deg, rgba(2, 6, 23, 0.96) 0%, rgba(15, 23, 42, 0.88) 44%, rgba(15, 23, 42, 0.44) 100%)',
        backgroundSize: "cover",
        backgroundPosition: "center right",
      }}
    >
      {/* Preload background image */}
      <img
        src={heroBackground}
        alt=""
        onLoad={() => setImageLoaded(true)}
        style={{ display: "none" }}
        loading="eager"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
      <div className="mx-auto grid min-h-[calc(100vh-81px)] w-full max-w-[1480px] items-center gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.72fr] lg:px-10">
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, ease: "easeOut" }}
          className="relative z-10 max-w-4xl"
        >
          <span className="chip-label border border-rose-300/20 bg-white/10 text-rose-200">
            Available for product builds
          </span>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <div className="mt-5 min-h-[68px] text-2xl font-medium text-white sm:text-4xl">
            <span className="text-slate-300">Building as a </span>
            <span className="inline-flex min-w-[190px] items-center border-b-4 border-[#ff4d5a] pb-1 text-white sm:min-w-[310px]">
              {displayText}
              <span className="hero-caret ml-1 inline-block h-[1em] w-[3px] bg-[#ff4d5a]" />
            </span>
          </div>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            I create premium frontend experiences, mobile apps, and backend-connected
            systems that feel modern, responsive, and business-ready.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#ff4d5a] px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:-translate-y-0.5 hover:bg-[#ff6470]"
            >
              View Work
              <FiArrowUpRight />
            </a>
            <a
              href="/CURRICULUM_VITAE.pdf"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/15"
            >
              CV
              <FiDownload />
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {profile.heroStats.map((item) => (
              <div key={item.label} className="rounded-lg border border-white/10 bg-white/10 p-4 backdrop-blur">
                <p className="text-2xl font-semibold text-white sm:text-3xl">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {profile.socialLinks.map((item) => {
              const Icon = FaGithub

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/5 text-lg text-white transition duration-300 hover:-translate-y-1 hover:border-[#ff4d5a] hover:bg-[#ff4d5a] hover:text-white hover:shadow-[0_16px_35px_rgba(255,77,90,0.28)]"
                  aria-label={item.label}
                >
                  <Icon />
                </a>
              )
            })}
          </div>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="relative z-10 hidden lg:block"
        >
          <div className="section-panel rounded-lg p-6">
            <div className="grid gap-4">
              {profile.skills.slice(0, 5).map((skill, index) => (
                <div key={skill} className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-950/55 px-5 py-4">
                  <span className="text-slate-200">{skill}</span>
                  <span className="text-sm font-semibold text-rose-300">0{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}

export default Hero
