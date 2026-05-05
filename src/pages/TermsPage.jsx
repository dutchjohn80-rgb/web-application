function TermsPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-slate-900/60 p-8 md:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
          Terms
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Terms of Service</h1>
        <div className="mt-10 space-y-8 text-slate-300">
          <section>
            <h2 className="text-2xl font-semibold text-white">Project scope</h2>
            <p className="mt-3 leading-8">
              All project work is based on the agreed scope, timeline, and deliverables.
              Any additional features or changes may require an updated agreement.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-white">Client responsibilities</h2>
            <p className="mt-3 leading-8">
              Clients should provide feedback, required content, access credentials,
              and approvals on time to help the project move smoothly.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-white">Payments and delivery</h2>
            <p className="mt-3 leading-8">
              Payment terms are defined before work starts. Final files, deployments,
              or source code handoff may depend on the agreed payment milestones.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-white">Contact</h2>
            <p className="mt-3 leading-8">
              For questions about these terms, email <a className="text-sky-300" href="mailto:dutch5242@gmail.com,dutchjohn80@gmail.com">dutch5242@gmail.com & dutchjohn80@gmail.com</a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

export default TermsPage
