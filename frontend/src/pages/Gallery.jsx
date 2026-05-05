import { useState } from 'react'
import PageHero from '../components/PageHero'
import { useReveal } from '../components/useReveal'

import img1 from '../assets/1 (1).webp'
import img2 from '../assets/1 (2).webp'
import img3 from '../assets/1 (3).webp'
import img4 from '../assets/1 (4).webp'
import img5 from '../assets/1 (5).webp'
import img6 from '../assets/1 (6).webp'

import img11 from '../assets/2 (1).webp'
import img12 from '../assets/2 (2).webp'
import img13 from '../assets/2 (3).webp'
import img14 from '../assets/2 (4).webp'
import img15 from '../assets/2 (5).webp'
import img16 from '../assets/2 (6).webp'
import img17 from '../assets/2 (7).webp'
import img18 from '../assets/2 (8).webp'
import img19 from '../assets/2 (9).webp'
import img20 from '../assets/2 (10).webp' 


import img22 from '../assets/3 (2).webp' 
import img23 from '../assets/3 (3).webp' 
import img24 from '../assets/3 (4).webp' 
import img25 from '../assets/3 (5).webp' 
import img26 from '../assets/3 (6).webp' 
import img27 from '../assets/3 (7).webp' 
import img28 from '../assets/3 (8).webp' 
import img29 from '../assets/3 (9).webp' 
import img30 from '../assets/3 (10).webp' 
import img31 from '../assets/3 (11).webp' 
import img32 from '../assets/3 (12).webp' 
import img33 from '../assets/3 (13).webp' 
import img34 from '../assets/3 (14).webp' 
import img35 from '../assets/3 (15).webp' 
import img36 from '../assets/3 (16).webp' 

import img41 from '../assets/4 (1).webp'
import img42 from '../assets/4 (2).webp'
import img43 from '../assets/4 (3).webp'
import img44 from '../assets/4 (4).webp'
import img45 from '../assets/4 (5).webp'
import img46 from '../assets/4 (6).webp'
import img47 from '../assets/4 (7).webp'
import img48 from '../assets/4 (8).webp'
import img49 from '../assets/4 (9).webp'
import img50 from '../assets/4 (10).webp'
import img51 from '../assets/4 (11).webp'
import img52 from '../assets/4 (12).webp'

import img61 from '../assets/5 (1).webp'
import img62 from '../assets/5 (2).webp'
import img63 from '../assets/5 (3).webp'
import img64 from '../assets/5 (4).webp'
import img65 from '../assets/5 (5).webp'
import img66 from '../assets/5 (6).webp'
import img67 from '../assets/5 (7).webp'
import img68 from '../assets/5 (8).webp'
import img69 from '../assets/5 (9).webp'
import img70 from '../assets/5 (10).webp'
import img71 from '../assets/5 (11).webp'
import img72 from '../assets/5 (12).webp'
import img73 from '../assets/5 (13).webp'
import img74 from '../assets/5 (14).webp'
import img75 from '../assets/5 (15).webp'
import img76 from '../assets/5 (16).webp'
import img77 from '../assets/5 (17).webp'
import img78 from '../assets/5 (18).webp'
import img79 from '../assets/5 (19).webp'
import img80 from '../assets/5 (20).webp'
import img81 from '../assets/5 (21).webp'
import img82 from '../assets/5 (22).webp'
import img83 from '../assets/5 (23).webp'
import img84 from '../assets/5 (24).webp'
import img85 from '../assets/5 (25).webp'
import img86 from '../assets/5 (26).webp'
import img87 from '../assets/5 (27).webp'
import img88 from '../assets/5 (28).webp'
import img89 from '../assets/5 (29).webp'
import img90 from '../assets/5 (30).webp'
import img91 from '../assets/5 (31).webp'
import img92 from '../assets/5 (32).webp'
import img93 from '../assets/5 (33).webp'
import img94 from '../assets/5 (34).webp'
import img95 from '../assets/5 (35).webp'
import img96 from '../assets/5 (36).webp'
import img97 from '../assets/5 (37).webp'
import img98 from '../assets/5 (38).webp'
import img99 from '../assets/5 (39).webp' 


/* ─── Gallery categories with Unsplash images (construction/landscape themed) ─── */
const categories = ['All', 'External Hardscape', 'Fabrication', 'Civil Works', 'PHE Works', 'Irrigation & Water Body']

const images = [
  // External Hardscape
  { cat: 'External Hardscape', src: img95, title: 'Precast Block Laying Works' },
  { cat: 'External Hardscape', src: img96, title: 'External Civil Finishes' },
  { cat: 'External Hardscape', src: img97, title: 'Hardscape Development Works' },
  { cat: 'External Hardscape', src: img98, title: 'Site Infrastructure Works' },
  { cat: 'External Hardscape', src: img99, title: 'External Development – Final Finishes' },
  { cat: 'External Hardscape', src: img61, title: 'Interlocking Paver Laying Works' },
  { cat: 'External Hardscape', src: img62, title: 'Landscape Planting & Park Development' },
  { cat: 'External Hardscape', src: img63, title: 'Site Development – Concrete Channel Works' },
  { cat: 'External Hardscape', src: img64, title: 'Illuminated Pathway – Night View' },
  { cat: 'External Hardscape', src: img65, title: 'Plot Development & Boundary Works' },
  { cat: 'External Hardscape', src: img66, title: 'Kerb Laying & Storm Drain Installation' },
  { cat: 'External Hardscape', src: img67, title: 'Road Kerb Construction Works' },
  { cat: 'External Hardscape', src: img68, title: 'Brick Work & Wall Construction' },
  { cat: 'External Hardscape', src: img69, title: 'Storm Water Drain Channel Works' },
  { cat: 'External Hardscape', src: img70, title: 'MS Pavilion Structure Works' },
  { cat: 'External Hardscape', src: img71, title: 'Concrete Retaining Wall Works' },
  { cat: 'External Hardscape', src: img72, title: 'Concrete Road with Side Drain' },
  { cat: 'External Hardscape', src: img73, title: 'Stone Masonry Compound Wall' },
  { cat: 'External Hardscape', src: img74, title: 'External Paver Laying – Development Site' },
  { cat: 'External Hardscape', src: img76, title: 'Large Format Paver Installation' },
  { cat: 'External Hardscape', src: img77, title: 'Concrete Road Pouring & Finishing' },
  { cat: 'External Hardscape', src: img78, title: 'MS Staircase & Observation Structure' },
  { cat: 'External Hardscape', src: img79, title: 'Concrete Amphitheater Steps Works' },
  { cat: 'External Hardscape', src: img80, title: 'Concrete Pathway & Slab Works' },
  { cat: 'External Hardscape', src: img81, title: 'Paver Jointing & Cutting Works' },
  { cat: 'External Hardscape', src: img82, title: 'Red Interlocking Paver Pathway' },
  { cat: 'External Hardscape', src: img83, title: 'Kerb & Drain Channel Construction' },
  { cat: 'External Hardscape', src: img84, title: 'Site Drainage Channel Works' },
  { cat: 'External Hardscape', src: img85, title: 'Paved Walkway with Landscape & Lighting' },
  { cat: 'External Hardscape', src: img86, title: 'Kerb Stone Installation' },
  { cat: 'External Hardscape', src: img87, title: 'Concrete & Kerb Laying Works' },
  { cat: 'External Hardscape', src: img88, title: 'Plotted Development – Aerial View' },
  { cat: 'External Hardscape', src: img89, title: 'Underground Structure – Rebar Works' },
  { cat: 'External Hardscape', src: img90, title: 'Stone Rubble Cladding – Compound Wall' },
  { cat: 'External Hardscape', src: img91, title: 'Paved Pathway with Lawn Development' },
  { cat: 'External Hardscape', src: img92, title: 'Grass Lawn & Stone Edging Works' },
  { cat: 'External Hardscape', src: img93, title: 'Waterbody & Concrete Channel Works' },
  { cat: 'External Hardscape', src: img94, title: 'Steel Roof Canopy Structure' },
  
   

  // Fabrication
  { cat: 'Fabrication', src: img41, title: 'MS Structure Erection on Site' },
  { cat: 'Fabrication', src: img42, title: 'Heavy Machinery & Crane Works' },
  { cat: 'Fabrication', src: img43, title: 'Glass Panel Installation Works' },
  { cat: 'Fabrication', src: img44, title: 'SS Railing – Ramp & Walkway' },
  { cat: 'Fabrication', src: img45, title: 'MS Handrail & Railing Works' },
  { cat: 'Fabrication', src: img46, title: 'Waterproofing Membrane Works' },
  { cat: 'Fabrication', src: img47, title: 'Curtain Wall Glass Facade Installation' },
  { cat: 'Fabrication', src: img48, title: 'High-Rise Facade & Scaffolding Works' },
  { cat: 'Fabrication', src: img49, title: 'MS Canopy Frame Assembly' },
  { cat: 'Fabrication', src: img50, title: 'Metal Cladding & Facade Works' },
  { cat: 'Fabrication', src: img51, title: 'Site Barricading & Hoarding Works' },
  { cat: 'Fabrication', src: img52, title: 'Spider Glazing & Glass Curtain Wall' },

  // Civil Works
  { cat: 'Civil Works', src: img22, title: 'Steel Structure Warehouse Construction' },
  { cat: 'Civil Works', src: img23, title: 'Steel Frame & Truss Fabrication' },
  { cat: 'Civil Works', src: img24, title: 'Concrete Pathway Laying' },
  { cat: 'Civil Works', src: img25, title: 'Foundation Excavation Works' },
  { cat: 'Civil Works', src: img26, title: 'Demolition & Formwork Removal' },
  { cat: 'Civil Works', src: img27, title: 'Roof Dismantling & Civil Works' },
  { cat: 'Civil Works', src: img28, title: 'Wall Construction – Labour Works' },
  { cat: 'Civil Works', src: img29, title: 'Steel Rebar & Reinforcement Works' },
  { cat: 'Civil Works', src: img30, title: 'Floor Screed & Plastering Works' },
  { cat: 'Civil Works', src: img31, title: 'Site Barricading & Hoarding Works' },
  { cat: 'Civil Works', src: img32, title: 'Site Survey & Layout Works' },
  { cat: 'Civil Works', src: img33, title: 'Retaining Wall Construction' },
  { cat: 'Civil Works', src: img34, title: 'Slab Reinforcement & Formwork' },
  { cat: 'Civil Works', src: img35, title: 'Concrete Flooring & Screed Works' },
  { cat: 'Civil Works', src: img36, title: 'Underground Sump & Drain Construction' },

  // PHE Works
  { cat: 'PHE Works', src: img11, title: 'Granite Flooring & Paving Works' },
  { cat: 'PHE Works', src: img12, title: 'AHU Overhead Piping Installation' },
  { cat: 'PHE Works', src: img13, title: 'Mechanical Equipment Installation' },
  { cat: 'PHE Works', src: img14, title: 'Plumbing & Valve Installation' },
  { cat: 'PHE Works', src: img15, title: 'External Plumbing – Downpipe Works' },
  { cat: 'PHE Works', src: img16, title: 'Underground Pipe Laying' },
  { cat: 'PHE Works', src: img17, title: 'Large Diameter Pipe Installation' },
  { cat: 'PHE Works', src: img18, title: 'Subsoil Pipe Laying Works' },
  { cat: 'PHE Works', src: img19, title: 'Subsoil Drainage with Geotextile' },
  { cat: 'PHE Works', src: img20, title: 'Multi-Utility Underground Pipe Installation' },


  // Irrigation & Water Body
  { cat: 'Irrigation & Water Body', src: img1, title: 'Circular Water Feature & Fountain Works' },
  { cat: 'Irrigation & Water Body', src: img2, title: 'Swimming Pool & Water Body Development' },
  { cat: 'Irrigation & Water Body', src: img3, title: 'Drip Irrigation – Landscape Planting' },
  { cat: 'Irrigation & Water Body', src: img4, title: 'Lawn Sprinkler Irrigation System' },
  { cat: 'Irrigation & Water Body', src: img5, title: 'Illuminated Pathway & Paving Works' },
  { cat: 'Irrigation & Water Body', src: img6, title: 'Garden Irrigation & Landscape Works' },
]

function GalleryCard({ img, index, onClick }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal group relative overflow-hidden rounded-sm cursor-pointer shadow-sm"
      style={{ transitionDelay: `${(index % 6) * 70}ms` }}
      onClick={() => onClick(img)}
    >
      <img
        src={img.src}
        alt={img.title}
        className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a3340]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <div>
          <span className="text-[#f2854a] text-[10px] tracking-widest uppercase font-body">{img.cat}</span>
          <p className="text-white font-display font-semibold text-[15px] mt-0.5">{img.title}</p>
        </div>
      </div>
      {/* Zoom icon */}
      <div className="absolute top-3 right-3 w-8 h-8 bg-[#f2854a] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="text-white text-[12px]">⤢</span>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [active,    setActive]    = useState('All')
  const [lightbox,  setLightbox]  = useState(null)

  const filtered = active === 'All' ? images : images.filter(i => i.cat === active)

  return (
    <main>
      <PageHero
        title="Gallery"
        subtitle="A visual showcase of our work across external development, fabrication, civil works, and MEP services."
      />

      <section className="py-20 md:py-28 bg-[#f7f8f9] min-h-screen">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2.5 mb-12">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-4 py-2 rounded-sm text-[13px] font-body font-medium transition-all duration-200 ${
                  active === c
                    ? 'bg-[#f2854a] text-white'
                    : 'bg-white text-[#697687] border border-gray-200 hover:border-[#f2854a] hover:text-[#f2854a]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((img, i) => (
              <GalleryCard key={`${img.title}-${i}`} img={img} index={i} onClick={setLightbox} />
            ))}
          </div>

          {/* Note */}
          <p className="mt-8 text-center text-[13px] text-gray-400 font-body">
            * Representative images shown. Actual project photos available on request.
          </p>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={lightbox.src.replace('w=600', 'w=1200')}
              alt={lightbox.title}
              className="w-full max-h-[80vh] object-contain rounded-sm"
            />
            <div className="mt-3 text-center">
              <span className="text-[#f2854a] text-[11px] tracking-widest uppercase font-body">{lightbox.cat}</span>
              <p className="text-white font-display font-semibold text-[18px] mt-1">{lightbox.title}</p>
            </div>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-4 -right-4 w-9 h-9 bg-[#f2854a] rounded-full text-white flex items-center justify-center hover:bg-[#d9673a] transition-colors text-lg font-bold"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
