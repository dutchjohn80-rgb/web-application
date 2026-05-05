import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { FiArrowRight } from "react-icons/fi"

import { projects } from "../data/projects"

const MotionArticle = motion.article

const filters = [
  { label: "All Work", value: "all" },
  { label: "Creative", value: "creative" },
  { label: "Digital", value: "digital" },
  { label: "Strategy", value: "strategy" },
  { label: "Development", value: "development" },
]

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") {
      return projects
    }

    return projects.filter((project) => project.filters.includes(activeFilter))
  }, [activeFilter])

  return (
    <section id="projects" className="section-shell">
      <div className="mx-auto max-w-4xl text-center">
        <p className="section-label">Portfolio</p>
        <h2 className="section-title">Portfolio</h2>
        <p className="section-copy">
          Selected work with practical product thinking, clean visual systems,
          and responsive interfaces that feel ready for real users.
        </p>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1480px] flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActiveFilter(filter.value)}
            className={`rounded-md border px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] transition ${
              activeFilter === filter.value
                ? "border-[#ff4d5a] bg-[#ff4d5a] text-white"
                : "border-slate-300 bg-transparent text-slate-900 dark:border-white/10 dark:text-white hover:border-[#ff4d5a]"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-12 grid max-w-[1480px] gap-7 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <MotionArticle
            key={project.slug}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: index * 0.12, ease: "easeOut" }}
            className="group"
          >
            <div className="surface-card overflow-hidden p-3">
              <div className="relative overflow-hidden rounded-md">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-[300px] w-full rounded-md object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="rounded-md bg-white/90 px-4 py-2 text-sm font-bold uppercase tracking-[0.14em] text-slate-900">
                    {project.category}
                  </span>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="flex h-12 w-12 items-center justify-center rounded-md bg-white/90 text-2xl text-[#ff4d5a] transition hover:bg-[#ff4d5a] hover:text-white"
                    aria-label={`Open ${project.title}`}
                  >
                    <FiArrowRight />
                  </Link>
                </div>
              </div>

              <div className="p-3 pt-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-red-50 px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#ff4d5a] dark:bg-[#251518] dark:text-[#ff5967]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-base text-slate-500 dark:text-[#8090af]">{project.year}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600 dark:text-[#a7a7a7]">{project.desc}</p>
              </div>
            </div>
          </MotionArticle>
        ))}
      </div>
    </section>
  )
}

export default Projects
