import { useState } from 'react'
import PageHero from '../components/PageHero'
import { useReveal } from '../components/useReveal'

const categories = ['All', 'Completed', 'Ongoing', 'Upcoming']

const projects = [
  // COMPLETED
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Master Plan – Hardscape & Utilities',
    tags: ['Hardscape', 'Plumbing', 'Irrigation', 'Storm Water'],
    desc: 'Master plan covering hardscape development, plumbing, storm water, flood mitigation, and complete irrigation system.',
  },
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Block M3 Parcel 2',
    tags: ['Pavers', 'Fabrication', 'Plumbing'],
    desc: 'External civil finishes including pavers laying, fabrication works, and complete external plumbing.',
  },
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Block K External Development',
    tags: ['Pavers', 'External Development'],
    desc: 'Complete pavers laying for external development across Block K.',
  },
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Block D1D2 – Barricade & Civil Works',
    tags: ['Barricade', 'Block Work', 'Plastering', 'HT Cabling'],
    desc: '6m height branding barricade works, wall block work and plastering, tree transplantation, HT cabling, guide wall, and retaining wall.',
  },
  {
    category: 'Completed',
    location: 'Embassy East Avenue',
    title: 'Site Clearance & Barricading',
    tags: ['Barricading', 'Site Clearance'],
    desc: 'Site clearances and comprehensive barricading works for Embassy East Avenue.',
  },
  {
    category: 'Completed',
    location: 'Yamarulu',
    title: 'Steel Structure Warehouse',
    tags: ['Steel Structure', 'Civil'],
    desc: 'Steel structure warehouse (120×55 ft) and 2BHK house construction.',
  },

  // ONGOING
  {
    category: 'Ongoing',
    location: 'Embassy Springs',
    title: 'Plotted Development',
    tags: ['Concrete Paving', 'Park Development', 'Underground Services'],
    desc: 'Concrete paving, grit finishing, kerb laying, park development, underground sump, light poles, DG, MS structure and features including kids play and gym area.',
  },
  {
    category: 'Ongoing',
    location: 'Manyata Embassy Campus',
    title: 'Block D3 – External Development & PHE',
    tags: ['Pavers', 'Plumbing', 'Irrigation', 'Concrete Paving'],
    desc: 'Pavers, kerbs and grass pavers laying, concrete paving, inside and external plumbing, and irrigation works.',
  },
  {
    category: 'Ongoing',
    location: 'Manyata Embassy Campus',
    title: 'Block M3 Parcel 01',
    tags: ['External Development', 'STP', 'Irrigation', 'SS Railing'],
    desc: 'External development, barricade, MS canopy, SS & MS railing, storm water underground sump, guard house, STP granite, automation irrigation system and MS fencing.',
  },
  {
    category: 'Ongoing',
    location: 'Manyata Embassy Campus',
    title: 'Block L4 – Drainage & Finishes',
    tags: ['Drainage', 'STP', 'Granite Flooring', 'SS Railing'],
    desc: 'Subsoil & surface drainage system, STP screed, granite flooring, SS railing, flood mitigation, painting, chamber construction, and puddle flange installation.',
  },
  {
    category: 'Ongoing',
    location: 'Embassy Tech Village',
    title: 'Compound Wall & Hardscape',
    tags: ['Compound Wall', 'Hardscape'],
    desc: 'Compound wall works and complete hardscape development for Embassy Tech Village.',
  },
  {
    category: 'Ongoing',
    location: 'Embassy Business Hub Phase 01',
    title: 'Multi-Scope Development',
    tags: ['Irrigation', 'Compound Wall', 'Façade', 'Branding'],
    desc: 'Irrigation work, compound wall construction, blockwork, plastering, electrical panel supply and installation, façade glass work, paintwork and branding logo fixing.',
  },
  {
    category: 'Ongoing',
    location: 'Embassy Zenith',
    title: 'Underground Services & Canopy',
    tags: ['Underground Services', 'MS Canopy', 'PHE'],
    desc: 'Subsoil and below-grade slab underground services, linear MS grating, puddle flange fixing, MS roof canopy, external PHE & irrigation work.',
  },
  {
    category: 'Ongoing',
    location: 'ARANYAM, Doddaballapur',
    title: 'External Development & Irrigation',
    tags: ['Pathway Works', 'Waterbody', 'Hardscape', 'MS Fabrication'],
    desc: 'External development including pathway works, waterbody and hardscape, irrigation systems, and MS fabrication works. Client: AMT Ventures.',
  },
  {
    category: 'Ongoing',
    location: 'RMZ Ecoworld',
    title: 'Pavers & Underground Works',
    tags: ['Pavers', 'Hume Pipe', 'Chamber Construction'],
    desc: 'Pavers removing and reinstallation, hume pipe laying, chamber construction, and fixing of FRP covers. Client: Brookfield Properties.',
  },
  {
    category: 'Ongoing',
    location: 'Purvankara Zenium & Promade',
    title: 'Irrigation Works',
    tags: ['Irrigation'],
    desc: 'Complete irrigation works for Purvankara Zenium and Promade developments.',
  },

  // UPCOMING
  {
    category: 'Upcoming',
    location: 'Divyasree Avance',
    title: 'Upcoming Development',
    tags: ['External Development'],
    desc: 'New project at Divyasree Avance. Scope to be defined.',
  },
  {
    category: 'Upcoming',
    location: 'Manyata Embassy Campus',
    title: 'Block F3',
    tags: ['External Development'],
    desc: 'Upcoming external development scope at Manyata Embassy Campus Block F3.',
  },
  {
    category: 'Upcoming',
    location: 'Embassy Business Hub',
    title: 'Phase 02',
    tags: ['Multi-Scope'],
    desc: 'Phase 02 of Embassy Business Hub development.',
  },
  {
    category: 'Upcoming',
    location: 'Prestige Oasis',
    title: 'Upcoming Project',
    tags: ['Development'],
    desc: 'Upcoming scope of works at Prestige Oasis.',
  },
  {
    category: 'Upcoming',
    location: 'SAP – Devanahalli',
    title: 'SAP Devanahalli',
    tags: ['Development'],
    desc: 'New project at SAP Devanahalli campus.',
  },
]

const statusColor = {
  Completed: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  Ongoing: { bg: 'bg-blue-50',  text: 'text-blue-700',  dot: 'bg-blue-500' },
  Upcoming: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
}

function ProjectCard({ project, delay }) {
  const ref = useReveal()
  const s   = statusColor[project.category]
  return (
    <div
      ref={ref}
      className="reveal card-hover bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden flex flex-col"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="h-1 bg-gradient-to-r from-[#f2854a] to-[#d9673a]" />
      <div className="p-6 flex flex-col flex-1">
        {/* Status badge */}
        <div className={`inline-flex items-center gap-1.5 self-start ${s.bg} ${s.text} text-[11px] font-body font-medium tracking-wide px-2.5 py-1 rounded-full mb-3`}>
          <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
          {project.category}
        </div>

        <p className="text-[#f2854a] font-body text-[11px] tracking-widest uppercase mb-1">{project.location}</p>
        <h3 className="font-display font-semibold text-[#3d4a56] text-[18px] mb-3 leading-snug">{project.title}</h3>
        <p className="text-[#697687] text-[13.5px] leading-relaxed flex-1">{project.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tags.map(t => (
            <span key={t} className="bg-[#f0f2f4] text-[#697687] text-[11px] font-body px-2.5 py-1 rounded-sm">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  const counts = categories.reduce((acc, c) => {
    acc[c] = c === 'All' ? projects.length : projects.filter(p => p.category === c).length
    return acc
  }, {})

  return (
    <main>
      <PageHero
        title="Our Projects"
        subtitle="A portfolio spanning completed, ongoing, and upcoming projects across Bangalore's premier real estate developments."
      />

      <section className="py-20 md:py-28 bg-[#f7f8f9] min-h-screen">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2.5 rounded-sm text-[13.5px] font-body font-medium transition-all duration-200 flex items-center gap-2 ${
                  active === c
                    ? 'bg-[#f2854a] text-white shadow-md'
                    : 'bg-white text-[#697687] border border-gray-200 hover:border-[#f2854a] hover:text-[#f2854a]'
                }`}
              >
                {c}
                <span className={`text-[11px] px-1.5 py-0.5 rounded-full ${active === c ? 'bg-white/20' : 'bg-gray-100'}`}>
                  {counts[c]}
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <ProjectCard key={`${p.title}-${i}`} project={p} delay={i * 60} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
