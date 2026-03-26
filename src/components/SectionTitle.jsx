function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">{label}</p>
      <h2 className="heading-font text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base text-gray-200">{subtitle}</p>}
    </div>
  )
}

export default SectionTitle
