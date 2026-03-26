import { useEffect, useState } from 'react'

const trustLogos = ['MetaMask', 'Ledger', 'Polygon', 'OpenSea']
const featuredNftImage = '/images/image1.jpg'

function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="hero-glow relative overflow-hidden px-6 pb-20 pt-10 sm:px-8 md:pb-24 md:pt-12">
      <div
        className="absolute left-8 top-16 h-24 w-24 rounded-full bg-indigo-400/20 blur-2xl"
        style={{ transform: `translateY(${scrollY * 0.08}px)` }}
      />
      <div
        className="absolute right-10 top-20 h-32 w-32 rounded-full bg-pink-400/18 blur-3xl"
        style={{ transform: `translateY(${scrollY * 0.12}px)` }}
      />
      <div
        className="absolute bottom-16 right-12 h-24 w-24 rounded-full bg-cyan-400/20 blur-2xl"
        style={{ transform: `translateY(${-scrollY * 0.07}px)` }}
      />

      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur sm:px-5">
          <div className="heading-font text-lg font-bold tracking-wide text-white">ArtMint</div>
          <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
            {['Marketplace', 'Creators', 'Drops', 'Roadmap'].map((item) => (
              <a key={item} href="#" className="transition hover:text-cyan-300">
                {item}
              </a>
            ))}
          </nav>
          <button className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold text-white sm:text-sm">
            Connect Wallet
          </button>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.03fr_0.97fr]">
          <div className="text-center lg:text-left">
            <p className="hero-enter heading-font text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/95">
              Next-Gen NFT Platform
            </p>
            <h1 className="hero-enter hero-enter-delay-1 heading-font mt-4 text-5xl font-bold leading-[1.04] text-white sm:text-6xl xl:text-7xl">
              Trade Digital Art
              <span className="block text-neon">with Proven Trust</span>
            </h1>
            <p className="hero-enter hero-enter-delay-2 mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
              Discover high-value collections, launch in minutes, and trade with deep liquidity, secure wallets, and
              creator-first royalties.
            </p>

            <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <button className="btn-primary pulse-glow rounded-xl px-7 py-3.5 text-sm font-bold text-white">
                Mint Your Artwork
              </button>
              <button className="btn-secondary rounded-xl px-7 py-3.5 text-sm font-semibold text-white">
                Explore NFTs
              </button>
            </div>

            <div className="hero-enter hero-enter-delay-4 mt-10 grid gap-4 sm:grid-cols-3">
              <article className="premium-pill rounded-2xl px-4 py-4">
                <p className="heading-font text-2xl font-bold text-white">142K+</p>
                <p className="text-xs tracking-wide text-slate-300">Verified Collectors</p>
              </article>
              <article className="premium-pill rounded-2xl px-4 py-4">
                <p className="heading-font text-2xl font-bold text-white">$280M+</p>
                <p className="text-xs tracking-wide text-slate-300">Market Volume</p>
              </article>
              <article className="premium-pill rounded-2xl px-4 py-4">
                <p className="heading-font text-2xl font-bold text-white">31K+</p>
                <p className="text-xs tracking-wide text-slate-300">Active Creators</p>
              </article>
            </div>

            <div className="hero-enter hero-enter-delay-5 mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="mr-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Trusted by</span>
              {trustLogos.map((logo) => (
                <span key={logo} className="premium-pill rounded-full px-3 py-1.5 text-xs text-slate-200">
                  {logo}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-enter hero-enter-delay-2 relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="floating relative rounded-[2rem] border border-white/20 bg-slate-950/55 p-4 shadow-[0_24px_45px_rgba(6,11,28,0.62)] backdrop-blur"
              style={{ transform: `translateY(${scrollY * 0.05}px)` }}
            >
              <div className="relative h-[24rem] overflow-hidden rounded-[1.5rem] border border-white/30 p-4 sm:h-[27rem]">
                {featuredNftImage ? (
                  <img
                    src={featuredNftImage}
                    alt="Featured NFT artwork"
                    className="absolute inset-0 block h-full w-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="nft-1 absolute inset-0" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-slate-900/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-3 py-1 text-xs font-bold text-white">
                  Featured Drop
                </span>
                <div className="absolute bottom-4 left-4 right-4 frame rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Genesis Collection</p>
                  <h3 className="heading-font mt-1 text-2xl font-bold text-white">Orbital #244</h3>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-200">
                    <div>
                      <p className="text-slate-400">Current Bid</p>
                      <p className="mt-0.5 text-base font-semibold text-white">4.80 ETH</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400">Auction Ends</p>
                      <p className="mt-0.5 text-base font-semibold text-white">09h 42m</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -left-6 top-10 frame floating-slow hidden rounded-2xl px-3 py-2 text-xs text-slate-100 sm:block">
                +2.4 ETH floor in 24h
              </div>
              <div className="absolute -right-7 bottom-14 frame floating rounded-2xl px-3 py-2 text-xs text-slate-100">
                91 people watching
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
