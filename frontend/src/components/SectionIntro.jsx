const SectionIntro = ({ eyebrow, title, description, align = 'left' }) => {
  const alignment = align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'

  return (
    <div className={alignment}>
      <p className="text-sm font-semibold uppercase tracking-[0.32em] text-stone-500">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-tight text-stone-950 sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-stone-600 sm:text-lg">{description}</p>
    </div>
  )
}

export default SectionIntro
