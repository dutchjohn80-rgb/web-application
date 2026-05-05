import { Link, useParams } from "react-router-dom"

import NotFoundPage from "./NotFoundPage"
import { projects } from "../data/projects"

function ProjectDetailsPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return <NotFoundPage />
  }

  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <Link to="/" className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-sky-300">
            Home / Portfolio Details
          </Link>
          <h1 className="mt-4 text-5xl font-semibold text-slate-900 dark:text-white">{project.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            {project.overview}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-[420px] w-full rounded-[2rem] object-cover"
            />

            <div className="mt-10 space-y-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-slate-900/60">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Challenge</h2>
                <p className="mt-4 leading-8 text-slate-700 dark:text-slate-300">{project.challenge}</p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Solution</h2>
                <p className="mt-4 leading-8 text-slate-700 dark:text-slate-300">{project.solution}</p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Result</h2>
                <p className="mt-4 leading-8 text-slate-700 dark:text-slate-300">{project.result}</p>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-slate-900/60">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Project Details</h2>
              <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Client</p>
                  <p className="mt-1">{project.client}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Category</p>
                  <p className="mt-1">{project.category}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Year</p>
                  <p className="mt-1">{project.year}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Duration</p>
                  <p className="mt-1">{project.duration}</p>
                </div>
              </div>
              <a
                href={project.liveUrl}
                className="mt-8 inline-flex rounded-full bg-sky-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-sky-300"
              >
                Start a Similar Project
              </a>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-slate-900/60">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Highlights</h2>
              <ul className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-blue-400 dark:bg-sky-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-slate-900/60">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Stack</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-300 bg-slate-100 px-4 py-2 text-sm text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default ProjectDetailsPage
