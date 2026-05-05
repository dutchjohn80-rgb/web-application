import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { FiArrowUpRight, FiCode, FiLayers, FiSmartphone } from "react-icons/fi"

import { services } from "../data/services"

const MotionArticle = motion.article

const serviceIcons = [FiCode, FiSmartphone, FiLayers]

function Services() {
  return (
    <section id="services" className="section-shell">
      <div className="mx-auto max-w-4xl text-center">
        <p className="section-label">Services</p>
        <h2 className="section-title">Services</h2>
        <p className="section-copy">
          Development services with a polished product mindset, clean hierarchy,
          and fast delivery across web, mobile, and API-connected systems.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-[1480px] gap-7 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => {
          const Icon = serviceIcons[index] || FiCode

          return (
            <MotionArticle
              key={service.slug}
              initial={{ opacity: 0, y: 38, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: "easeOut", delay: index * 0.12 }}
              className="surface-card group p-7 hover:-translate-y-2 hover:border-rose-200 dark:hover:border-rose-400/40"
            >
              <div className="icon-tile h-14 w-14 text-2xl transition duration-500 group-hover:scale-110">
                <Icon />
              </div>
              <p className="mt-8 text-sm font-bold uppercase tracking-[0.22em] text-rose-500">
                {service.tagline}
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">
                {service.title}
              </h3>
              <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-[#a8a8a8]">
                {service.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.tools.slice(0, 3).map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <Link
                to={`/services/${service.slug}`}
                className="mt-8 inline-flex items-center gap-2 rounded-md border border-rose-200 px-4 py-3 text-sm font-bold uppercase tracking-[0.14em] text-[#ff4d5a] transition group-hover:border-[#ff4d5a] group-hover:bg-[#ff4d5a] group-hover:text-white dark:border-rose-400/20"
              >
                Explore
                <FiArrowUpRight />
              </Link>
            </MotionArticle>
          )
        })}
      </div>
    </section>
  )
}

export default Services
