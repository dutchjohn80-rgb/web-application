import { motion } from "framer-motion"
import { FiAward, FiBookOpen, FiBriefcase, FiMonitor } from "react-icons/fi"

import { education, experience } from "../data/site"

const MotionArticle = motion.article

const experienceIcons = [FiBriefcase, FiMonitor, FiAward]
const educationIcons = [FiAward, FiBookOpen]

function Resume() {
  return (
    <section id="resume" className="section-shell">
      <div className="mx-auto max-w-4xl text-center">
        <p className="section-label">Resume</p>
        <h2 className="section-title">Resume</h2>
        <p className="section-copy">
          A practical journey across frontend implementation, product work, UI polish,
          and real-world delivery with React, Flutter, and Laravel APIs.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-[1480px] gap-10 lg:grid-cols-2">
        <div>
          <span className="pill-badge">Experience</span>
          <h3 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Professional Journey
          </h3>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-[#b5b5b5]">
            Product-minded frontend work focused on building usable interfaces and
            moving projects from concept to dependable launch.
          </p>

          <div className="mt-10 space-y-7">
            {experience.map((item, index) => {
              const Icon = experienceIcons[index] || FiBriefcase
              return (
                <MotionArticle
                  key={item.role}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.85, delay: index * 0.12, ease: "easeOut" }}
                  className={`rounded-lg border p-7 ${
                    index === 0
                      ? "border-red-300 bg-red-50 dark:border-[#6a2930] dark:bg-[linear-gradient(140deg,#1d1819,#151515)]"
                      : "border-slate-200 bg-white dark:border-white/8 dark:bg-[#1a1a1a]"
                  }`}
                >
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <div className="icon-tile h-14 w-14 text-2xl">
                      <Icon />
                    </div>
                    {item.badge ? (
                      <span className="rounded-md bg-[#341a1d] px-4 py-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#ff6b77]">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>
                  <h4 className="text-3xl font-semibold text-slate-900 dark:text-white">{item.role}</h4>
                  <p className="mt-3 text-xl text-slate-600 dark:text-[#b9b9b9]">{item.company}</p>
                  <span className="mt-4 inline-flex rounded-md bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 dark:bg-[#2a171a] dark:text-[#ff5765]">
                    {item.period}
                  </span>
                  <p className="mt-8 text-lg leading-9 text-slate-600 dark:text-[#9f9f9f]">{item.description}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-red-300 px-3 py-2 text-sm text-red-700 dark:border-[#4f252a] dark:text-[#ff6874]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </MotionArticle>
              )
            })}
          </div>
        </div>

        <div>
          <span className="pill-badge">Education</span>
          <h3 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Academic Background
          </h3>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-[#b5b5b5]">
            Continuous learning through practical development, real projects, and
            consistent improvement in design implementation and engineering delivery.
          </p>

          <div className="relative mt-10 space-y-12 before:absolute before:bottom-0 before:left-[26px] before:top-0 before:w-px before:bg-red-300 dark:before:bg-[#8e2531]">
            {education.map((item, index) => {
              const Icon = educationIcons[index] || FiBookOpen
              return (
                <MotionArticle
                  key={item.title}
                  initial={{ opacity: 0, x: 34 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, delay: index * 0.14, ease: "easeOut" }}
                  className="relative pl-20"
                >
                  <div className="absolute left-0 top-10 z-10 flex h-[52px] w-[52px] items-center justify-center rounded-lg border-4 border-red-100 bg-[#ff4d5a] text-2xl text-white shadow-[0_0_0_10px_rgba(255,77,90,0.08)] dark:border-[#2a171a]">
                    <Icon />
                  </div>
                  <div className="surface-card p-7">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <span className="rounded-md bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 dark:bg-[#2a171a] dark:text-[#ff5765]">
                        {item.period}
                      </span>
                      <span className="text-lg font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-[#8f8f8f]">
                        {item.level}
                      </span>
                    </div>
                    <h4 className="mt-6 text-3xl font-semibold text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="mt-3 text-xl text-slate-600 dark:text-[#d0c0b4]">{item.school}</p>
                    <p className="mt-8 text-lg leading-9 text-slate-600 dark:text-[#9f9f9f]">{item.description}</p>
                  </div>
                </MotionArticle>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume
