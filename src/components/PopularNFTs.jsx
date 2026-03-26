const nfts = [
  {
    name: 'Cyber Dreams',
    artist: 'Nexa Atelier',
    price: '2.5 ETH',
    bid: '2.8 ETH',
    likes: '1.2K',
    views: '8.3K',
    tag: 'Hot',
    image: '/images/image1.jpg',
    imageFit: 'contain',
    className: 'nft-1',
  },
  {
    name: 'Geometric Soul',
    artist: 'Anita Moko',
    price: '1.8 ETH',
    bid: '2.1 ETH',
    likes: '940',
    views: '5.6K',
    tag: 'Trending',
    image: '/images/image2.jpg',
    imageFit: 'contain',
    className: 'nft-2',
  },
  {
    name: 'Neon Nights',
    artist: 'Cybro Kids',
    price: '3.2 ETH',
    bid: '3.6 ETH',
    likes: '1.9K',
    views: '11.2K',
    tag: 'Limited',
    image: '/images/image3.jpg',
    imageFit: 'contain',
    className: 'nft-3',
  },
  {
    name: 'Pastel Vibes',
    artist: 'Yumi Wave',
    price: '2.0 ETH',
    bid: '2.2 ETH',
    likes: '870',
    views: '4.8K',
    tag: 'Hot',
    image: '/images/image4.jpg',
    imageFit: 'contain',
    className: 'nft-4',
  },
  {
    name: 'Future Vision',
    artist: 'Nori Future',
    price: '4.1 ETH',
    bid: '4.9 ETH',
    likes: '2.3K',
    views: '14.7K',
    tag: 'Trending',
    image: '/images/image5.jpg',
    imageFit: 'contain',
    className: 'nft-5',
  },
]

function PopularNFTs() {
  return (
    <section className="section-deep section-shell px-6 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/90">Marketplace</p>
            <h2 className="heading-font text-4xl font-bold text-white sm:text-5xl">
              Popular <span className="text-neon">NFTs</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300 md:mx-0">
              Explore verified collections with real-time bids, social traction, and creator credibility.
            </p>
          </div>
          <button className="btn-secondary mx-auto rounded-xl px-5 py-3 text-sm font-semibold text-white md:mx-0">
            View Live Auctions
          </button>
        </div>

        <div className="mb-7 rounded-3xl border border-cyan-200/20 bg-cyan-500/5 px-4 py-4 backdrop-blur sm:px-5">
          <div className="grid gap-4 text-center text-sm text-slate-200 sm:grid-cols-3">
            <p>
              <span className="heading-font mr-1 text-xl text-white">84%</span> verified creators
            </p>
            <p>
              <span className="heading-font mr-1 text-xl text-white">24/7</span> fraud monitoring
            </p>
            <p>
              <span className="heading-font mr-1 text-xl text-white">0.12%</span> avg marketplace fee
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {nfts.map((nft, index) => (
            <article
              key={nft.name}
              className="stagger-item pop-card frame group mx-auto w-full max-w-sm overflow-hidden rounded-3xl sm:max-w-none"
            >
              <div
                className={`${nft.image ? '' : nft.className} relative h-52 w-full border-b border-white/20 bg-slate-900`}
              >
                {nft.image && (
                  <img
                    src={nft.image}
                    alt={nft.name}
                    className="block h-full w-full"
                    style={{ objectFit: nft.imageFit || 'cover' }}
                    loading="lazy"
                  />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                  {nft.tag}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-slate-950/55 px-2.5 py-1 text-[11px] font-medium text-slate-100 backdrop-blur">
                  #{200 + index}
                </span>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/90">
                  <span className="rounded-full bg-slate-900/55 px-2.5 py-1 backdrop-blur">Likes {nft.likes}</span>
                  <span className="rounded-full bg-slate-900/55 px-2.5 py-1 backdrop-blur">Views {nft.views}</span>
                </div>
              </div>

              <div className="p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h3 className="heading-font text-xl font-bold text-white">{nft.name}</h3>
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-300">
                      <span className="h-5 w-5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500" />
                      by {nft.artist}
                    </div>
                  </div>
                </div>

                <div className="premium-pill rounded-2xl p-3">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <p>Current Price</p>
                    <p>Highest Bid</p>
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <p className="text-sm font-bold text-cyan-200">{nft.price}</p>
                    <p className="text-sm font-semibold text-white">{nft.bid}</p>
                  </div>
                </div>

                <button className="btn-primary mt-4 w-full rounded-xl px-4 py-2.5 text-xs font-bold text-white">
                  Place Bid
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 text-center">
          <button className="btn-primary pulse-glow w-full rounded-xl px-7 py-3 text-sm font-bold text-white sm:w-auto">
            View All NFTs
          </button>
        </div>
      </div>
    </section>
  )
}

export default PopularNFTs
