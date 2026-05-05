import { motion } from "framer-motion"
import {
  FiAward,
  FiBriefcase,
  FiCalendar,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi"
import { FaDownload, FaGithub, FaInstagram, FaLinkedinIn, FaStar, FaXTwitter } from "react-icons/fa6"

import portrait from "../assets/img/profile/profile copy.webp"
import { profile } from "../data/site"

const MotionDiv = motion.div

const detailIcons = {
  Experience: FiBriefcase,
  Degree: FiAward,
  "Based In": FiMapPin,
  Email: FiMail,
  Phone: FiPhone,
  Availability: FiCalendar,
}

const socialIcons = [
  { href: "https://www.linkedin.com", icon: FaLinkedinIn, label: "LinkedIn" },
  { href: "https://github.com/dutchjohn80-rgb", icon: FaGithub, label: "GitHub" },
  { href: "https://x.com", icon: FaXTwitter, label: "Twitter" },
  { href: "https://www.instagram.com", icon: FaInstagram, label: "Instagram" },
]

function SectionHeading() {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <p className="section-label">About Me</p>
      <h2 className="section-title">About Me</h2>
      <p className="section-copy">
        I build modern products with a focus on clean structure, polished interfaces,
        and practical solutions that fit real users and growing businesses.
      </p>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading />

      <div className="mx-auto mt-14 grid max-w-[1480px] gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <MotionDiv
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="surface-card p-8 sm:p-10"
        >
          <div className="mx-auto flex w-fit flex-col items-center">
            <div className="relative">
              <div className="rounded-lg border-[6px] border-[#ff4d5a] p-2">
                <img
                  src={portrait}
                  alt="John Dutch"
                  className="h-32 w-32 rounded-md object-cover"
                />
              </div>
              <span className="absolute bottom-3 right-0 h-5 w-5 rounded-md bg-[#1ed39b] ring-4 ring-white dark:ring-slate-900" />
            </div>
            <h3 className="mt-6 text-3xl font-semibold text-slate-900 dark:text-white">{profile.name}</h3>
            <p className="mt-2 text-xl text-[#ff4d5a]">{profile.role}</p>
            <div className="mt-6 flex items-center gap-1 text-[#ffc857]">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <span className="ml-2 text-lg font-semibold text-slate-700 dark:text-[#d4d4d4]">4.8</span>
            </div>
          </div>

          <div className="my-8 h-px bg-slate-200 dark:bg-white/10" />

          <div className="grid grid-cols-3 gap-3 text-center">
            {profile.cardStats.map((item) => (
              <div key={item.label} className="rounded-lg bg-slate-50 p-4 dark:bg-white/[0.04]">
                <p className="text-3xl font-semibold text-[#ff4d5a] sm:text-4xl">{item.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-[#8f8f8f]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="my-8 h-px bg-slate-200 dark:bg-white/10" />

          <div className="space-y-4">
            <a
              href="/CURRICULUM_VITAE.pdf"
              className="flex items-center justify-center gap-3 rounded-md bg-[#ff4d5a] px-6 py-4 text-lg font-semibold text-white transition hover:bg-[#ff606c]"
            >
              <FaDownload />
              Download CV
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-3 rounded-md bg-rose-50 px-6 py-4 text-lg font-semibold text-[#ff4d5a] transition hover:bg-rose-100 dark:bg-[#2c1a1c] dark:text-[#ff727c] dark:hover:bg-[#3a2024]"
            >
              <FiMail />
              Contact
            </a>
          </div>

          <div className="my-8 h-px bg-slate-200 dark:bg-white/10" />

          <div className="flex justify-center gap-4">
            {socialIcons.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 text-lg text-slate-700 transition hover:bg-[#ff4d5a] hover:text-white dark:bg-white/5 dark:text-white"
                  aria-label={item.label}
                >
                  <Icon />
                </a>
              )
            })}
          </div>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, delay: 0.12, ease: "easeOut" }}
        >
          <span className="chip-label">About Me</span>
          <h3 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            {profile.aboutLead}
          </h3>
          <p className="mt-8 text-lg leading-9 text-slate-600 dark:text-[#b5b5b5]">{profile.about}</p>
          <p className="mt-6 text-lg leading-9 text-slate-600 dark:text-[#b5b5b5]">
            I care about interfaces that look confident, code that stays maintainable,
            and product decisions that make sense when the project grows.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {profile.details.map((item, index) => {
              const Icon = detailIcons[item.label]
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, delay: index * 0.1, ease: "easeOut" }}
                  className="surface-card p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="icon-tile mt-1">
                      <Icon />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-[#868686]">
                        {item.label}
                      </p>
                      <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{item.value}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-12">
            <span className="chip-label">Core Skills</span>
            <h4 className="mt-6 text-4xl font-semibold text-slate-950 dark:text-white">
              Technical Proficiency
            </h4>
            <div className="mt-10 space-y-8">
              {profile.skillLevels.map((skill, index) => (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, delay: index * 0.1, ease: "easeOut" }}
                >
                  <div className="mb-3 flex items-center justify-between text-lg">
                    <span className="font-medium text-slate-900 dark:text-white">{skill.label}</span>
                    <span className="font-semibold text-[#ff4d5a]">{skill.value}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-200 dark:bg-[#232323]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.25, delay: 0.22 + index * 0.12, ease: "easeOut" }}
                      className="h-3 rounded-full bg-gradient-to-r from-[#ff4d5a] to-[#ff8aa4]"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}

export default About
