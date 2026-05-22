import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '../components/useReveal'

import img1 from "../assets/banner1.jpg"
import img2 from "../assets/banner2.jpg"
import img3 from "../assets/banner3.jpg"
import img4 from "../assets/banner4.jpg"

import img11 from "../assets/banner11 (4).webp"
import img12 from "../assets/banner11 (3).webp"
import img13 from "../assets/banner11 (2).webp"
import img14 from "../assets/banner11 (1).webp"


const stats = [
  { value: '10+', label: 'Years of Excellence' },
  { value: '50+', label: 'Projects Completed' },
  { value: '10+', label: 'Trusted Clients' },
  { value: '3', label: 'Core Service Divisions' },
]

const services = [
  {
    icon: '🏗️',
    title: 'External Development',
    desc: 'Plotted development, civil finishes, compound walls, storm water drains, walkways, concrete paving, underground water tanks, STP, and parks development.',
  },
  {
    icon: '⚙️',
    title: 'Fabrication Works',
    desc: 'Barricading works, MS canopy, MS structures, PEB structures, SS railing, AHU piping, and flood mitigation piping with precision craftsmanship.',
  },
  {
    icon: '🔧',
    title: 'MEP Services',
    desc: 'Plumbing, flood mitigation, underground services, AHU, surface & subsoil drainage, manual & automation irrigation systems, and waterbody works.',
  },
]

const clients = [
  'Embassy (REIT)',
  'Brookfield Properties (REIT)',
  'Brigade',
  'Purvankara',
  'AMT Ventures',
  'Shreeji Associates',
  'B L Kashyap & Sons',
  'Micron Electricals',
  'Divyasree Avance',
]

const featuredProjects = [
  {
    title: 'Embassy Springs',
    type: 'Plotted Development',
    desc: 'Concrete paving, park development, underground services, kids play area, gym area, pavilion & MS structures.',
  },
  {
    title: 'Manyata Embassy Campus',
    type: 'External Development & PHE',
    desc: 'Multi-block development covering hardscape, plumbing, storm water, flood mitigation, and irrigation systems.',
  },
  {
    title: 'ARANYAM Doddaballapur',
    type: 'Landscape & Hardscape',
    desc: 'External development, pathway works, waterbody, hardscape, irrigation and MS fabrication works.',
  },
]

function StatCard({ value, label }) {
  const ref = useRef(null)
  const [count, setCount] = useState(0)
  const numeric = parseInt(value)
  const suffix = value.replace(/[0-9]/g, '')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          let current = 0
          const duration = 1500
          const increment = numeric / (duration / 16)
          const timer = setInterval(() => {
            current += increment
            if (current >= numeric) {
              setCount(numeric)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, 16)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [numeric])

  return (
    <div ref={ref} className="reveal text-center">
      <div className="text-4xl md:text-5xl font-display font-bold text-[#f2854a]">
        {count}{suffix}
      </div>
      <div className="mt-1 text-[13.5px] text-[#697687] font-body tracking-wide">{label}</div>
    </div>
  )
}

function ServiceCard({ icon, title, desc, delay }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal card-hover bg-white border border-gray-100 rounded-sm p-7 shadow-sm"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-display font-semibold text-[#3d4a56] text-[19px] mb-3">{title}</h3>
      <div className="w-10 h-0.5 bg-[#f2854a] mb-4 rounded-full" />
      <p className="text-[#697687] text-[16px] leading-relaxed">{desc}</p>
    </div>
  )
}

const bannerImages = [img2, img3, img4, img11, img1,img12, img13, img14]

export default function Home() {
  const statsRef    = useReveal()
  const clientsRef  = useReveal()
  const sectionRef  = useReveal()
  const projectRef0 = useReveal()
  const projectRef1 = useReveal()
  const projectRef2 = useReveal()
  const projectRefs = [projectRef0, projectRef1, projectRef2]
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % bannerImages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#2a3340]">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                #f2854a 0,
                #f2854a 1px,
                transparent 0,
                transparent 50%
              )`,
              backgroundSize: '30px 30px',
            }}
          />
        </div>

        {/* Image Slider – right side */}
        <div
          className="absolute right-0 top-0 bottom-0 w-[45%] hidden lg:block overflow-hidden"
          style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0 100%)' }}
        >
          {bannerImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Banner ${i + 1}`}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
              style={{ opacity: i === currentSlide ? 1 : 0 }}
            />
          ))}
          {/* Subtle orange tint overlay */}
          <div className="absolute inset-0 bg-[#f2854a]/20" />
          {/* Slide dots */}
          <div className="absolute bottom-8 right-8 flex gap-2 z-10">
            {bannerImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className="transition-all duration-300 rounded-full bg-white"
                style={{
                  width: i === currentSlide ? '20px' : '8px',
                  height: '8px',
                  opacity: i === currentSlide ? 1 : 0.5,
                }}
              />
            ))}
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 w-full pt-28 pb-16">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 bg-[#f2854a]/20 border border-[#f2854a]/40 text-[#f2854a] text-[11.5px] tracking-[0.2em] font-body uppercase px-4 py-2 mb-6 rounded-sm animate-fadeUp"
            >
              <span className="w-2 h-2 rounded-full bg-[#f2854a] animate-pulse" />
              Est. 2014 · Bangalore, India
            </div>
            <h1
              className="font-display text-white font-bold text-5xl md:text-6xl lg:text-[68px] leading-[1.1] animate-fadeUp delay-100"
            >
              Building<br />
              <span className="text-[#f2854a]">the Future</span><br />
              with Precision
            </h1>
            <p
              className="mt-6 text-gray-300 font-body text-[16px] leading-relaxed max-w-xl animate-fadeUp delay-200"
            >
              Pushpak Associates delivers world-class external development, fabrication,
              and MEP services for Bangalore's most prestigious real estate projects.
            </p>
            <div
              className="mt-8 flex flex-wrap gap-4 animate-fadeUp delay-300"
            >
              <Link to="/projects" className="btn-orange">
                View Our Projects
              </Link>
              <Link to="/contact" className="btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-[11px] font-body tracking-widest animate-fadeIn delay-600">
          <span>SCROLL</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-gray-500 to-transparent" />
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-14 bg-[#f0f2f4] border-b border-gray-200">
        <div
          ref={statsRef}
          className="reveal max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map(s => <StatCard key={s.label} {...s} />)}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div ref={sectionRef} className="reveal mb-12">
            <p className="text-[#f2854a] font-body text-[12px] tracking-[0.25em] uppercase mb-2">What We Do</p>
            <h2 className="section-title font-display font-bold text-[#3d4a56] text-3xl md:text-4xl">
              Our Core Services
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {services.map((s, i) => (
              <ServiceCard key={s.title} {...s} delay={i * 120} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/about" className="btn-outline inline-block">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="py-20 md:py-28" style={{ background: '#f7f8f9' }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[#f2854a] font-body text-[12px] tracking-[0.25em] uppercase mb-2">Portfolio</p>
              <h2 className="section-title font-display font-bold text-[#3d4a56] text-3xl md:text-4xl">
                Featured Projects
              </h2>
            </div>
            <Link to="/projects" className="text-[#f2854a] font-body text-[16px] hover:underline self-start md:self-auto">
              All Projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((p, i) => (
                <div
                  key={p.title}
                  ref={projectRefs[i]}
                  className="reveal card-hover bg-white rounded-sm overflow-hidden shadow-sm border border-gray-100"
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  {/* Colored top bar */}
                  <div className="h-1.5 bg-gradient-to-r from-[#f2854a] to-[#d9673a]" />
                  <div className="p-7">
                    <span className="inline-block bg-[#f2854a]/10 text-[#f2854a] text-[11px] tracking-wide font-body uppercase px-3 py-1 rounded-sm mb-3">
                      {p.type}
                    </span>
                    <h3 className="font-display font-semibold text-[#3d4a56] text-[20px] mb-3">{p.title}</h3>
                    <p className="text-[#697687] text-[16px] leading-relaxed">{p.desc}</p>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENTS TICKER ── */}
      <section className="py-16 bg-[#3d4a56] overflow-hidden">
        <div ref={clientsRef} className="reveal mb-8 text-center">
          <p className="text-[#f2854a] font-body text-[12px] tracking-[0.25em] uppercase">Trusted By</p>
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

      {/* ── CTA ── */}
      <section className="py-20 bg-gradient-to-br from-[#f2854a] to-[#d9673a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-5 md:px-10 text-center">
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl leading-tight">
            Ready to Start Your Next Project?
          </h2>
          <p className="mt-4 text-orange-100 font-body text-[16px] leading-relaxed">
            Partner with Pushpak Associates for precision-driven construction and landscape
            development across Bangalore's premier developments.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-[#f2854a] font-body font-semibold px-8 py-3 rounded-sm hover:bg-orange-50 transition-colors"
            >
              Get in Touch
            </Link>
            <Link
              to="/projects"
              className="border-2 border-white text-white font-body font-medium px-8 py-3 rounded-sm hover:bg-white hover:text-[#f2854a] transition-colors"
            >
              View Projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
