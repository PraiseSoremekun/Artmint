const features = [
  {
    title: 'Blockchain Secure',
    text: 'Your assets stay protected with audited contracts, multi-sig treasury controls, and immutable provenance.',
    proof: 'CertiK-style audits',
  },
  {
    title: 'Artist Royalties',
    text: 'Automated royalty routing keeps creators paid on every secondary sale without manual claims.',
    proof: 'Up to 10% programmable royalties',
  },
  {
    title: 'NFT Marketplace',
    text: 'Deep liquidity pools and curated ranking surfaces help collectors discover and transact faster.',
    proof: 'Sub-second order matching',
  },
]

function Features() {
  return (
    <section className="section-mid section-shell px-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/90">Why ArtMint</p>
          <h2 className="heading-font text-4xl font-bold text-white sm:text-5xl">
            Why Choose <span className="text-neon">ArtMint</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Built for serious creators and collectors who need reliability, speed, and transparent ownership.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item, index) => (
            <article key={item.title} className="stagger-item pop-card frame rounded-3xl p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-sm font-bold">
                {index + 1}
              </div>
              <h3 className="heading-font text-3xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.text}</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300">{item.proof}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
