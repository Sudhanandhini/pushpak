import PageHero from '../components/PageHero'
import { useReveal } from '../components/useReveal'

import about from "../assets/banner2.jpg"

const services = [
  {
    title: 'External Development',
    items: [
      'Plotted development',
      'Civil finishes',
      'Compound walls',
      'Storm water drains & walkways',
      'Concrete paving',
      'Underground water tanks',
      'STP installations',
      'Parks development',
    ],
  },
  {
    title: 'Fabrication',
    items: [
      'Barricading works',
      'MS Canopy',
      'MS & PEB structures',
      'SS Railing',
      'AHU piping',
      'Flood mitigation piping',
    ],
  },
  {
    title: 'MEP Services',
    items: [
      'Plumbing',
      'Flood mitigation',
      'Underground services',
      'AHU systems',
      'Surface & subsoil drainage',
      'Manual & automation irrigation',
      'Waterbody works',
    ],
  },
]

const clients = [
  'Embassy (REIT)',
  'Brookfield Properties (REIT)',
  'Brigade',
  'Purvankara',
  'AMT Ventures',
  'Shreeji Associates',
  'Associates Project Infra',
  'B L Kashyap & Sons',
  'Micron Electricals',
  'Divyasree Avance',
]

const values = [
  { icon: '🎯', title: 'Precision', desc: 'Every project is executed with meticulous attention to detail, ensuring the highest standards of quality.' },
  { icon: '🤝', title: 'Reliability', desc: 'Delivering on promises and timelines, building long-term partnerships with every client.' },
  { icon: '🌿', title: 'Sustainability', desc: 'Integrating eco-conscious practices in external development and landscape works.' },
  { icon: '🏆', title: 'Excellence', desc: "A decade of proven results working with Bangalore's most prestigious real estate brands." },
]

export default function About() {
  const introRef   = useReveal()
  const valRef     = useReveal()
  const clientsRef = useReveal()

  return (
    <main>
      <PageHero
        title="About Us"
        subtitle="Over a decade of building Bangalore's premier infrastructure with precision, expertise, and unwavering commitment."
      />

      {/* ── Company Story ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Text */}
            <div ref={introRef} className="reveal">
              <p className="text-[#f2854a] font-body text-[12px] tracking-[0.25em] uppercase mb-2">Our Story</p>
              <h2 className="section-title font-display font-bold text-[#3d4a56] text-3xl md:text-4xl mb-6">
                A Decade of Building Excellence
              </h2>
              <p className="text-[#697687] text-[16px] leading-relaxed mb-5">
                Established in 2014, Pushpak Associates is a distinguished proprietorship firm based in
                Bangalore, India. With a firm commitment to excellence and client satisfaction, we have
                swiftly carved a niche for ourselves in the construction and landscape development industry.
              </p>
              <p className="text-[#697687] text-[16px] leading-relaxed mb-5">
                From humble beginnings, we have grown to serve Bangalore's most prestigious real estate
                clients — including Embassy REIT and Brookfield Properties — delivering complex multi-scope
                projects across external development, fabrication, and MEP services.
              </p>
              <p className="text-[#697687] text-[16px] leading-relaxed">
                Our team's depth of expertise, combined with a passion for precision, ensures that every
                project we undertake meets the highest standards of quality and is completed on time.
              </p>

              {/* Key Details */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  ['Founded', '2014'],
                  ['Location', 'Bangalore, India'],
                  ['GSTIN', '29AFLPY5521J1ZR'],
                  ['Type', 'Proprietorship Firm'],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[#f0f2f4] px-4 py-3 rounded-sm">
                    <div className="text-[11px] font-body text-[#f2854a] tracking-widest uppercase">{k}</div>
                    <div className="text-[#3d4a56] font-display font-semibold text-[16px] mt-0.5">{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual */}
            <div className="relative flex justify-center items-center">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-[#f0f2f4] flex items-center justify-center relative">
                <img
                  src={about}
                  alt="Pushpak Associates"
                  className="w-72 h-72 object-cover rounded-full md:w-96 md:h-96"
                />
                {/* Orbiting badge */}
                <div
                  className="absolute -top-4 -right-4 bg-[#f2854a] text-white rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-lg"
                >
                  <span className="font-display font-bold text-2xl leading-none">10+</span>
                  <span className="text-[9px] tracking-wider text-center leading-tight">YEARS<br/>EXP.</span>
                </div>
                <div
                  className="absolute -bottom-4 -left-4 bg-[#3d4a56] text-white rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-lg"
                >
                  <span className="font-display font-bold text-2xl leading-none">50+</span>
                  <span className="text-[9px] tracking-wider text-center leading-tight">PROJECTS<br/>DONE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Values ── */}
      <section className="py-20 bg-[#f7f8f9]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div ref={valRef} className="reveal mb-12 text-center">
            <p className="text-[#f2854a] font-body text-[12px] tracking-[0.25em] uppercase mb-2">What Drives Us</p>
            <h2 className="section-title center font-display font-bold text-[#3d4a56] text-3xl md:text-4xl">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const ref = useReveal()
              return (
                <div
                  key={v.title}
                  ref={ref}
                  className="reveal card-hover bg-white p-7 rounded-sm text-center border border-gray-100 shadow-sm"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="font-display font-semibold text-[#3d4a56] text-[18px] mb-2">{v.title}</h3>
                  <div className="w-8 h-0.5 bg-[#f2854a] mx-auto mb-3 rounded-full" />
                  <p className="text-[#697687] text-[16px] leading-relaxed">{v.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="mb-12">
            <p className="text-[#f2854a] font-body text-[12px] tracking-[0.25em] uppercase mb-2">Capabilities</p>
            <h2 className="section-title font-display font-bold text-[#3d4a56] text-3xl md:text-4xl">
              Services We Offer
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((s, i) => {
              const ref = useReveal()
              return (
                <div
                  key={s.title}
                  ref={ref}
                  className="reveal"
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-full bg-[#f2854a] flex items-center justify-center text-white font-display font-bold text-[16px]">
                      {i + 1}
                    </div>
                    <h3 className="font-display font-semibold text-[#3d4a56] text-[19px]">{s.title}</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {s.items.map(item => (
                      <li key={item} className="flex items-start gap-2.5 text-[#697687] text-[16px]">
                        <span className="text-[#f2854a] mt-1 shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Clients Ticker ── */}
      <section className="py-16 bg-[#3d4a56] overflow-hidden">
        <div ref={clientsRef} className="reveal mb-8 text-center">
          <p className="text-[#f2854a] font-body text-[12px] tracking-[0.25em] uppercase mb-2">Who We Serve</p>
          <h2 className="font-display font-bold text-white text-2xl mt-1">Our Esteemed Clients</h2>
        </div>
        <div className="relative">
          <div className="animate-ticker flex gap-16 whitespace-nowrap">
            {[...clients, ...clients].map((c, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-3 text-gray-300 font-body text-[17px] font-medium shrink-0"
              >
                <span className="w-2 h-2 rounded-full bg-[#f2854a] inline-block shrink-0" />
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
