import { useMemo } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { FiMenu, FiMoon, FiSun } from "react-icons/fi"

import { useTheme } from "../context/ThemeContext.jsx"
import useScrollSpy from "../hooks/useScrollSpy"
const homeLinks = [
  { href: "/#top", id: "top", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#resume", label: "Resume" },
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
]

function Navbar() {
  const location = useLocation()
  const onHome = location.pathname === "/"
  const { theme, toggleTheme } = useTheme()

  const links = useMemo(
    () => homeLinks.map((item) => ({ ...item, id: item.id || item.href.replace("/#", "") })),
    []
  )

  // Always call the hook, but only use result on homepage
  const activeSection = useScrollSpy(links, 140)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 text-slate-900 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/85 dark:text-white">
      <div className="mx-auto flex w-full max-w-[1480px] items-center justify-between px-6 py-4 sm:px-8 lg:px-10">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold tracking-tight sm:text-xl">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#ff4d5a] text-sm font-bold text-white">
            JD
          </span>
          Dutch Tech Studio
        </Link>

        <nav className="hidden items-center gap-10 text-lg text-slate-600 dark:text-slate-300 xl:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition hover:text-[#ff4d5a] ${
                onHome && activeSection === link.id ? "text-[#ff4d5a]" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
          <NavLink
            to="/privacy"
            className={({ isActive }) =>
              isActive ? "text-[#ff4d5a]" : "transition hover:text-[#ff4d5a]"
            }
          >
            Privacy
          </NavLink>
          <NavLink
            to="/terms"
            className={({ isActive }) =>
              isActive ? "text-[#ff4d5a]" : "transition hover:text-[#ff4d5a]"
            }
          >
            Terms
          </NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-lg transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <a
            href={onHome ? "#contact" : "/#contact"}
            className="hidden rounded-md bg-[#ff4d5a] px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#ff5f6b] sm:inline-flex"
          >
            Contact
          </a>
          <FiMenu className="text-xl xl:hidden" aria-hidden="true" />
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-white/5 xl:hidden">
        <div className="no-scrollbar mx-auto flex w-full max-w-[1480px] gap-3 overflow-x-auto px-4 py-3 sm:px-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                onHome && activeSection === link.id
                  ? "border-[#ff4d5a] bg-[#ff4d5a] text-white"
                  : "border-slate-300 bg-slate-100 text-slate-600 hover:border-[#ff4d5a] dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Navbar
