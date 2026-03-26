const testimonials = [
  {
    quote: 'ArtMint changed my monthly income. The royalty system is transparent, and payouts are always on time.',
    name: 'Sarah Chen',
    role: 'Digital Artist',
    metric: '$84K volume sold',
  },
  {
    quote: 'The listing flow is insanely smooth. I minted a 24-piece collection and sold out in one evening drop.',
    name: 'Marco Rodriguez',
    role: 'NFT Creator',
    metric: '24/24 sold',
  },
  {
    quote: 'I use ArtMint to discover curated art. Creator verification and wallet scoring reduce collector risk.',
    name: 'Emily Watson',
    role: 'NFT Collector',
    metric: '120+ pieces collected',
  },
  {
    quote: 'Execution speed and bid depth feel institutional. It is the most reliable NFT market I have traded on.',
    name: 'David Kim',
    role: 'Collector',
    metric: '4.9/5 reliability',
  },
]

function Testimonials() {
  return (
    <section className="section-mid section-shell px-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/90">Community</p>
          <h2 className="heading-font text-4xl font-bold text-white sm:text-5xl">
            What Our <span className="text-neon">Community</span> Says
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Trusted by creators and collectors who demand secure trading, transparent royalties, and premium UX.
          </p>
        </div>

        <div className="brand-grid mb-7 grid gap-4 rounded-3xl p-5 text-sm text-slate-200 md:grid-cols-4">
          <p>
            <span className="heading-font text-xl text-white">4.9/5</span> user rating
          </p>
          <p>
            <span className="heading-font text-xl text-white">410K+</span> verified wallets
          </p>
          <p>
            <span className="heading-font text-xl text-white">1.8M+</span> NFTs listed
          </p>
          <p>
            <span className="heading-font text-xl text-white">99.98%</span> uptime
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item) => (
            <article key={item.name} className="stagger-item pop-card frame rounded-3xl p-5">
              <p className="text-sm leading-relaxed text-slate-200">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.13em] text-cyan-300">{item.metric}</p>
              <p className="mt-4 text-sm font-bold text-white">{item.name}</p>
              <p className="text-xs text-slate-300">{item.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

