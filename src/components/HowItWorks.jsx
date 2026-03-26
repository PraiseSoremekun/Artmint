const steps = [
  {
    title: 'Upload',
    text: 'Upload your artwork, unlock metadata templates, and optimize your listing before launch.',
    metric: '2 min setup',
  },
  {
    title: 'Mint',
    text: 'Mint on audited smart contracts with optimized gas routing and chain-level verification.',
    metric: '99.9% success rate',
  },
  {
    title: 'Showcase',
    text: 'Publish to curated discovery feeds and start live bidding from global collectors instantly.',
    metric: '180+ countries',
  },
]

function HowItWorks() {
  return (
    <section className="section-deep section-shell px-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/90">Simple Process</p>
          <h2 className="heading-font text-4xl font-bold text-white sm:text-5xl">
            How It <span className="text-neon">Works</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Launch collections quickly with a creator flow designed for professionals and first-time artists.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="stagger-item pop-card frame relative rounded-3xl p-7">
              <span className="premium-pill absolute right-4 top-4 rounded-full px-2.5 py-1 text-xs text-slate-200">
                {index + 1}
              </span>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-base font-bold">
                {step.title[0]}
              </div>
              <h3 className="heading-font text-3xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.text}</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-300">{step.metric}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
