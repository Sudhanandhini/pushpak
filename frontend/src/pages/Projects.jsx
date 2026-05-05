import { useState } from 'react'
import PageHero from '../components/PageHero'
import { useReveal } from '../components/useReveal'

const categories = ['All', 'Completed', 'Ongoing', 'Upcoming']

const projects = [
  // COMPLETED
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Master Plan',
    tags: ['Hardscape', 'Plumbing', 'Storm Water', 'Flood Mitigation', 'Irrigation'],
    desc: 'Hardscape development, Plumbing, Storm water & flood mitigation, and Irrigation System.',
  },
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Block M3 Parcel 2',
    tags: ['Pavers', 'Fabrication', 'Plumbing'],
    desc: 'External civil finishes – Pavers laying, fabrication, and External plumbing.',
  },
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Block K External Development',
    tags: ['Pavers', 'External Development'],
    desc: 'Pavers laying.',
  },
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Parcel A Tower -01 & 2',
    tags: ['Block Work', 'Plastering'],
    desc: 'Block work & Plastering works.',
  },
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Block L4',
    tags: ['Site Clearance', 'Ramp Construction', 'Pavers'],
    desc: 'Site Clearance and Construction of Ramp, Pavers removing & re-installation.',
  },
  {
    category: 'Completed',
    location: 'Manyata Embassy Campus',
    title: 'Block D1D2',
    tags: ['Barricade', 'Block Work', 'Plastering', 'HT Cabling', 'Tree Transplantation'],
    desc: '6m height Branding Barricade works, Wall Block work and plastering, Tree Transplantation, HT cabling, Guide wall, and retaining wall.',
  },
  {
    category: 'Completed',
    location: 'Embassy East Avenue',
    title: 'Site Clearance & Barricading',
    tags: ['Site Clearance', 'Barricading'],
    desc: 'Site clearances and barricading works.',
  },
  {
    category: 'Completed',
    location: 'Yamarulu',
    title: 'Ware House (Client Requirement)',
    tags: ['Steel Structure', 'Civil'],
    desc: 'Steel Structure ware House (120×55ft) and 2BHK House.',
  },

  // ONGOING
  {
    category: 'Ongoing',
    location: 'Embassy Springs',
    title: 'Plotted Development',
    tags: ['Concrete Paving', 'Park Development', 'Underground Services', 'MS Structure'],
    desc: 'Concrete paving, grit finishing, kerb laying, park development, Underground services – kids play, gym area, Pavilion, underground sump, Light pole, DG, MS structure Pedstral Foundation and features.',
  },
  {
    category: 'Ongoing',
    location: 'Manyata Embassy Campus',
    title: 'Block D3 – External Development & PHE',
    tags: ['Pavers', 'Concrete Paving', 'Plumbing', 'Irrigation'],
    desc: 'External development & PHE – Irrigation works: Pavers, kerbs, and grass Pavers laying, Concrete paving, Inside Plumbing, External Plumbing.',
  },
  {
    category: 'Ongoing',
    location: 'Manyata Embassy Campus',
    title: 'Block M3 Parcel -01',
    tags: ['External Development', 'Barricade', 'MS Canopy', 'SS Railing', 'STP', 'Irrigation'],
    desc: 'External development, Barricade, MS Canopy, SS & MS Railing, Stock Foundation, Strom water Underground Sump, guard house, Toilets Blockwork, Plastering, ledge wall, floor screed, cinder filling, hume pipe laying, STP granite, Staircase granite, Spider glazing, automation Irrigation system and MS Fencing.',
  },
  {
    category: 'Ongoing',
    location: 'Manyata Embassy Campus',
    title: 'Block L4',
    tags: ['Drainage', 'STP', 'Granite Flooring', 'SS Railing', 'Flood Mitigation'],
    desc: 'Subsoil & Surface Drainage system, STP screed, granite flooring, SS railing, flood, Manson flood mitigation, Painting, Chamber construction, and Puddle flange installation.',
  },
  {
    category: 'Ongoing',
    location: 'Manyata Embassy Campus',
    title: 'D1D2 Block',
    tags: ['Retaining Wall', 'Drainage'],
    desc: 'Construction of Retaining wall, Subsoil, and surface Drainage system.',
  },
  {
    category: 'Ongoing',
    location: 'Manyata Embassy Campus',
    title: 'Block F2',
    tags: ['Plumbing', 'Irrigation', 'Block Work', 'Plastering'],
    desc: 'Plumbing, Irrigation works, Block Work and Plastering works.',
  },
  {
    category: 'Ongoing',
    location: 'Embassy Tech Village',
    title: 'Compound Wall & Hardscape',
    tags: ['Compound Wall', 'Hardscape'],
    desc: 'Compound wall works and Hardscape works.',
  },
  {
    category: 'Ongoing',
    location: 'Embassy Business Hub Phase -01',
    title: 'Multi-Scope Development',
    tags: ['Irrigation', 'Compound Wall', 'Blockwork', 'Façade', 'Branding'],
    desc: 'Irrigation work, Construction of Compound wall, Blockwork, Plastering, Electrical Panel supply and installation, Façade glass work, paintwork and Branding Logo fixing.',
  },
  {
    category: 'Ongoing',
    location: 'Embassy Zenith',
    title: 'Underground Services & Canopy',
    tags: ['Underground Services', 'MS Grating', 'MS Canopy', 'PHE', 'Irrigation'],
    desc: 'Subsoil and below grade slab underground services, Linier MS grating, puddle flange fixing, MS roof canopy, External PHE & Irrigation work.',
  },
  {
    category: 'Ongoing',
    location: 'Embassy Vertex – Residency Road',
    title: 'Guide Wall & Barricade',
    tags: ['Guide Wall', 'Barricade'],
    desc: 'Construction of Guide wall & Barricade works.',
  },
  {
    category: 'Ongoing',
    location: 'ARANYAM Doddaballapur, Bangalore',
    title: 'External Development & MS Fabrication',
    tags: ['Pathway Works', 'Waterbody', 'Hardscape', 'Irrigation', 'MS Fabrication'],
    desc: 'External development (Pathway works, Waterbody and Hardscape Works), Irrigation, and MS Fabrication works. Client: AMT Ventures.',
  },
  {
    category: 'Ongoing',
    location: 'RMZ Ecoworld',
    title: 'Pavers & Underground Works',
    tags: ['Pavers', 'Hume Pipe', 'Chamber Construction', 'FRP Covers'],
    desc: 'Pavers removing and Re-installation, Hume pipe Laying, Chamber construction, and fixing of FRP covers. Client: Brookfield Properties.',
  },
  {
    category: 'Ongoing',
    location: 'Purvankara Zenium & Promade',
    title: 'Irrigation Works',
    tags: ['Irrigation'],
    desc: 'Irrigation works.',
  },
  {
    category: 'Ongoing',
    location: 'Purva Meraki',
    title: 'Subsoil Drainage',
    tags: ['Drainage'],
    desc: 'Subsoil Drainage works.',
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
        <p className="text-[#697687] text-[15px] leading-relaxed flex-1">{project.desc}</p>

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
                className={`px-5 py-2.5 rounded-sm text-[16px] font-body font-medium transition-all duration-200 flex items-center gap-2 ${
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
