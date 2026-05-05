export default function PageHero({ title, subtitle, bg = '#3d4a56' }) {
  return (
    <section
      className="pt-36 pb-20 relative overflow-hidden"
      style={{ background: bg }}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10"
        style={{ background: '#f2854a', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10"
        style={{ background: '#f2854a', transform: 'translate(-30%, 30%)' }} />

      <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">
        <div className="inline-block bg-[#f2854a] text-white text-[11px] tracking-[0.2em] font-body uppercase px-4 py-1.5 mb-4 rounded-sm">
          Pushpak Associates
        </div>
        <h1 className="font-display font-bold text-white text-4xl md:text-5xl leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-gray-300 font-body text-[15px] max-w-lg">
            {subtitle}
          </p>
        )}
        {/* Breadcrumb line */}
        <div className="mt-6 flex items-center gap-2 text-[13px] text-gray-400 font-body">
          <span>Home</span>
          <span className="text-[#f2854a]">›</span>
          <span className="text-[#f2854a]">{title}</span>
        </div>
      </div>
    </section>
  )
}
