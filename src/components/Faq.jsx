import { useState } from 'react'

const faqs = [
  {
    question: 'What is an NFT?',
    answer: 'An NFT is a unique on-chain token that proves ownership of a digital item such as art, music, or collectibles.',
  },
  {
    question: 'How much does it cost to mint an NFT?',
    answer: 'Minting costs depend on network activity. ArtMint provides live gas estimates before confirmation so fees stay predictable.',
  },
  {
    question: 'How do artist royalties work?',
    answer: 'You set royalty percentages during minting. Smart contracts automatically route your share on every eligible secondary sale.',
  },
  {
    question: 'Is my artwork secure on the blockchain?',
    answer: 'Yes. Metadata and ownership records are anchored on-chain and verified through audited contracts with anti-fraud monitoring.',
  },
]

function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section-deep section-shell px-6 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300/90">Need Help?</p>
          <h2 className="heading-font text-4xl font-bold text-white sm:text-5xl">
            Frequently Asked <span className="text-neon">Questions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Everything you need to know before you mint, list, and scale your collection on ArtMint.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <article
                key={item.question}
                className={`frame pop-card rounded-2xl px-5 py-4 transition ${isOpen ? 'faq-open border-cyan-300/50' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-base font-semibold text-white">{item.question}</span>
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-lg text-cyan-200 transition ${
                      isOpen ? 'rotate-45 bg-cyan-400/15' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <div className="faq-answer">
                  <div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.answer}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="mb-3 text-sm text-slate-300">Still have questions?</p>
          <button className="btn-primary pulse-glow rounded-xl px-6 py-3 text-sm font-bold text-white">Contact Support</button>
        </div>
      </div>
    </section>
  )
}

export default Faq

