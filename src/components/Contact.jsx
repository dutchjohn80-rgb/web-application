import emailjs from "@emailjs/browser"
import { useRef, useState } from "react"
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi"

import { contactInfo } from "../data/site"

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const RATE_LIMIT_SECONDS = 30

// Basic input sanitization
const sanitizeInput = (input) => {
  if (!input) return ""
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<[^>]*>/g, "")
    .trim()
}

const infoIcons = [FiMapPin, FiMail, FiPhone]

function Contact() {
  const form = useRef(null)
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState("")
  const [lastSubmission, setLastSubmission] = useState(0)

  const sendEmail = async (event) => {
    event.preventDefault()

    if (!form.current) {
      return
    }

    // Rate limiting - prevent spam (30 seconds between submissions)
    const now = Date.now() // Milliseconds
    if (now - lastSubmission < RATE_LIMIT_SECONDS * 1000) {
      setStatus("Please wait 30 seconds before sending another message.")
      return
    }

    // Basic form validation
    const formData = new FormData(form.current)
    const email = sanitizeInput(formData.get('email')?.toString())
    const name = sanitizeInput(formData.get('name')?.toString())
    const subject = sanitizeInput(formData.get('subject')?.toString())
    const message = sanitizeInput(formData.get('message')?.toString())

    if (!name || !email || !subject || !message) {
      setStatus("Please fill in all required fields.")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setStatus("Please enter a valid email address.")
      return
    }

    // Length validation to prevent abuse
    if (name.length > 100 || subject.length > 200 || message.length > 2000) {
      setStatus("Input too long. Please shorten your message.")
      return
    }

    try {
      setIsSending(true)
      setStatus("")

      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      form.current.reset()
      setLastSubmission(now)
      setStatus("Message sent successfully. I will get back to you soon.")
    } catch (error) {
      console.error("Email sending failed:", error)
      setStatus("Message failed to send. Please try again or email me directly.")
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" className="section-shell">
      <div className="mx-auto grid max-w-[1480px] gap-10 lg:grid-cols-[0.7fr_1fr]">
        <div className="surface-card p-8">
          <p className="section-label text-left">Contact</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Let&apos;s build something strong together
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-[#aaaaaa]">
            If you need a frontend developer, a Flutter app, or a Laravel-backed
            product, send a message and let&apos;s talk through the goals.
          </p>

          <div className="mt-8 space-y-5">
            {contactInfo.map((item, index) => {
              const Icon = infoIcons[index] || FiMail

              return (
                <div key={item.label} className="rounded-lg border border-slate-100 bg-slate-50 p-5 transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex items-start gap-4">
                    <div className="icon-tile">
                      <Icon />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-slate-500 dark:text-[#777777]">
                        {item.label}
                      </p>
                      <p className="mt-2 text-lg font-medium text-slate-900 dark:text-white">{item.value}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="surface-card p-8">
          <form ref={form} onSubmit={sendEmail} className="grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="rounded-md border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 placeholder:text-slate-400 focus:border-[#ff4d5a] focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-[#6f6f6f]"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Your Email"
                className="rounded-md border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 placeholder:text-slate-400 focus:border-[#ff4d5a] focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-[#6f6f6f]"
              />
            </div>

            <input
              type="text"
              name="subject"
              required
              placeholder="Project Subject"
              className="rounded-md border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 placeholder:text-slate-400 focus:border-[#ff4d5a] focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-[#6f6f6f]"
            />

            <textarea
              name="message"
              required
              rows="6"
              placeholder="Tell me about your project"
              className="rounded-md border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 placeholder:text-slate-400 focus:border-[#ff4d5a] focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-[#6f6f6f]"
            ></textarea>

            <button
              type="submit"
              disabled={isSending}
              className="inline-flex items-center justify-center gap-3 rounded-md bg-[#ff4d5a] px-6 py-4 font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#ff5e6a] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <FiArrowUpRight />
              {isSending ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p className={`text-sm ${
                status.includes("successfully") ? "text-green-400" : "text-red-400"
              }`}>{status}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
