function PrivacyPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-slate-900/60 p-8 md:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">
          Privacy
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Privacy Policy</h1>
        <div className="mt-10 space-y-8 text-slate-300">
          <section>
            <h2 className="text-2xl font-semibold text-white">Information I collect</h2>
            <p className="mt-3 leading-8">
              When you contact me through the portfolio form, I may receive your
              name, email address, subject, and message. This information is used
              only to respond to your inquiry and discuss your project.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-white">How your data is used</h2>
            <p className="mt-3 leading-8">
              Contact information is used for communication about freelance work,
              project requests, and follow-up conversations. I do not sell your
              information or use it for unrelated marketing.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-white">Third-party services</h2>
            <p className="mt-3 leading-8">
              This site uses EmailJS to send contact form messages. Their service
              may process the submitted information so the message can be delivered.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-white">Contact</h2>
            <p className="mt-3 leading-8">
              If you have privacy questions, email <a className="text-sky-300" href="mailto:dutch5242@gmail.com,dutchjohn80@gmail.com">dutch5242@gmail.com & dutchjohn80@gmail.com</a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

export default PrivacyPage
