import { Link } from "react-router-dom"

function NotFoundPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-20">
      <div className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">
          404
        </p>
        <h1 className="mt-4 text-5xl font-semibold text-white">Page not found</h1>
        <p className="mt-6 leading-8 text-slate-300">
          The page you were trying to open does not exist in the React version of
          the site yet. Let&apos;s get you back to the portfolio.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-sky-400 px-6 py-3 font-medium text-slate-950 transition hover:bg-sky-300"
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}

export default NotFoundPage
