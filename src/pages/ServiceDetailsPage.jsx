import { Link, useParams } from "react-router-dom"

import NotFoundPage from "./NotFoundPage"
import { services } from "../data/services"

function ServiceDetailsPage() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    return <NotFoundPage />
  }

  return (
    <main className="px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-slate-900/60">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-600 dark:text-slate-500">{service.tagline}</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">{service.title}</h1>
            <p className="mt-4 text-slate-700 dark:text-slate-300">{service.summary}</p>
            <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Starting at</p>
                <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">{service.price}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">Delivery</p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{service.delivery}</p>
              </div>
            </div>
            <a
              href="/#contact"
              className="mt-8 inline-flex rounded-full bg-sky-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-sky-300"
            >
              Start Project
            </a>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-slate-900/60">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Tools</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {service.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-slate-300 bg-slate-100 px-4 py-2 text-sm text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </aside>

        <section>
          <Link to="/" className="text-sm text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-sky-300">
            Home / Service Details
          </Link>
          <img
            src={service.image}
            alt={service.title}
            className="mt-6 h-[360px] w-full rounded-[2rem] object-cover"
          />

          <div className="mt-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-slate-900/60">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">What you get</h2>
            <ul className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
              {service.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-blue-400 dark:bg-sky-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-slate-900/60">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Workflow</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {service.workflow.map((step, index) => (
                <div key={step} className="rounded-2xl border border-slate-300 bg-slate-100 p-5 dark:border-white/10 dark:bg-slate-950/60">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-600 dark:text-slate-500">
                    Step {index + 1}
                  </p>
                  <p className="mt-3 text-lg font-medium text-slate-900 dark:text-white">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default ServiceDetailsPage
