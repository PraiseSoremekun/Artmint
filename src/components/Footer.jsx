function Footer() {
  return (
    <footer className="section-mid section-shell px-6 pb-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="brand-grid overflow-hidden rounded-3xl p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/95">Newsletter</p>
              <h3 className="heading-font text-4xl font-bold text-white sm:text-5xl">
                Stay in the <span className="text-neon">Loop</span>
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Get curated NFT drops, creator highlights, and market intelligence directly to your inbox.
              </p>
            </div>
            <form className="flex w-full flex-col gap-3 sm:flex-row lg:justify-end">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-white/20 bg-slate-900/65 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-cyan-300/70 focus:outline-none"
              />
              <button type="submit" className="btn-primary pulse-glow rounded-xl px-5 py-3 text-sm font-bold text-white">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div>
            <h4 className="heading-font text-3xl font-bold text-white">ArtMint</h4>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              Create, collect, and trade premium digital art with enterprise-grade security and creator-first tools.
            </p>
          </div>

          <div>
            <h5 className="text-sm font-bold uppercase tracking-[0.12em] text-white">Quick Links</h5>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {['Explore', 'Create', 'Marketplace', 'Artists', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="transition hover:text-cyan-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-bold uppercase tracking-[0.12em] text-white">Resources</h5>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {['Help Center', 'Terms of Service', 'Privacy Policy', 'Community Guidelines', 'API Documentation'].map(
                (link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-cyan-300">
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-3">
            <a href="#" className="btn-secondary rounded-lg px-3 py-1.5 text-xs font-semibold text-white">
              IG
            </a>
            <a href="#" className="btn-secondary rounded-lg px-3 py-1.5 text-xs font-semibold text-white">
              X
            </a>
            <a href="#" className="btn-secondary rounded-lg px-3 py-1.5 text-xs font-semibold text-white">
              DC
            </a>
          </div>
          <p className="text-xs text-slate-400">(c) 2026 ArtMint. Built for creators and collectors worldwide.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

