import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-12 dark:border-white/10 dark:bg-slate-950">
      <div className="mx-auto grid max-w-[1480px] gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
        <div>
          <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">John Dutch</h3>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-600 dark:text-[#9b9b9b]">
            React, Flutter, and Laravel developer building modern web and mobile
            products for startups, businesses, and ambitious founders.
          </p>
          <div className="mt-6 flex gap-3 text-sm text-slate-900 dark:text-white">
            <a
              href="/#projects"
              className="rounded-md border border-slate-300 px-4 py-2 hover:border-[#ff4d5a] hover:text-[#ff4d5a] dark:border-white/10"
            >
              Projects
            </a>
            <a
              href="/CURRICULUM_VITAE.pdf"
              className="rounded-md border border-slate-300 px-4 py-2 hover:border-[#ff4d5a] hover:text-[#ff4d5a] dark:border-white/10"
            >
              Download CV
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-[#6f6f6f]">
            Navigation
          </h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-700 dark:text-[#c8c8c8]">
            <a href="/#about" className="hover:text-[#ff4d5a]">About</a>
            <a href="/#services" className="hover:text-[#ff4d5a]">Services</a>
            <a href="/#projects" className="hover:text-[#ff4d5a]">Projects</a>
            <a href="/#contact" className="hover:text-[#ff4d5a]">Contact</a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-[#6f6f6f]">
            Legal
          </h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-700 dark:text-[#c8c8c8]">
            <Link to="/privacy" className="hover:text-[#ff4d5a]">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#ff4d5a]">Terms of Service</Link>
            <a href="mailto:dutch5242@gmail.com,dutchjohn80@gmail.com" className="hover:text-[#ff4d5a]">
              dutch5242@gmail.com & dutchjohn80@gmail.com
            </a>
            <p className="text-slate-500 dark:text-[#6f6f6f]">
              Tanzania - Available for freelance and remote work
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[1480px] border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-white/10 dark:text-[#6f6f6f]">
        &copy; 2026 John Dutch. Built in React and tailored from the Dutch Tech Studio design direction.
      </div>
    </footer>
  )
}

export default Footer
