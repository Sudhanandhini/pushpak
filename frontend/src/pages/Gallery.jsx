import { useState } from 'react'
import PageHero from '../components/PageHero'
import { useReveal } from '../components/useReveal'

/* ─── Gallery categories with Unsplash images (construction/landscape themed) ─── */
const categories = ['All', 'External Hardscape', 'Fabrication', 'Civil Works', 'PHE Works', 'Irrigation & Water Body']

const images = [
  // External Hardscape
  { cat: 'External Hardscape', src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80', title: 'Paver Laying – Embassy Springs' },
  { cat: 'External Hardscape', src: 'https://images.unsplash.com/photo-1590622974070-b9af-4f2e1a7e47c1?w=600&q=80', title: 'Concrete Paving Works' },
  { cat: 'External Hardscape', src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', title: 'Kerb Laying & Road Work' },
  { cat: 'External Hardscape', src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80', title: 'Park Development' },
  { cat: 'External Hardscape', src: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=600&q=80', title: 'Compound Wall Construction' },
  { cat: 'External Hardscape', src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80', title: 'External Development Overview' },

  // Fabrication
  { cat: 'Fabrication', src: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&q=80', title: 'MS Canopy Structure' },
  { cat: 'Fabrication', src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80', title: 'Barricading Works' },
  { cat: 'Fabrication', src: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80', title: 'SS Railing Installation' },
  { cat: 'Fabrication', src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80', title: 'PEB Steel Structure' },
  { cat: 'Fabrication', src: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&q=80', title: 'MS Structure Assembly' },

  // Civil Works
  { cat: 'Civil Works', src: 'https://images.unsplash.com/photo-1590622974070-b9af-4f2e1a7e47c1?w=600&q=80', title: 'Retaining Wall Construction' },
  { cat: 'Civil Works', src: 'https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?w=600&q=80', title: 'Block Work & Plastering' },
  { cat: 'Civil Works', src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80', title: 'Foundation Works' },
  { cat: 'Civil Works', src: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=600&q=80', title: 'Underground Sump Construction' },
  { cat: 'Civil Works', src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80', title: 'Civil Finishes' },

  // PHE Works
  { cat: 'PHE Works', src: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80', title: 'Underground Pipe Laying' },
  { cat: 'PHE Works', src: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600&q=80', title: 'AHU Piping Installation' },
  { cat: 'PHE Works', src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80', title: 'Flood Mitigation Piping' },
  { cat: 'PHE Works', src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', title: 'Subsoil Drainage System' },

  // Irrigation & Water Body
  { cat: 'Irrigation & Water Body', src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80', title: 'Sprinkler Irrigation System' },
  { cat: 'Irrigation & Water Body', src: 'https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?w=600&q=80', title: 'Waterbody Development' },
  { cat: 'Irrigation & Water Body', src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80', title: 'Landscape Irrigation' },
  { cat: 'Irrigation & Water Body', src: 'https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=600&q=80', title: 'Automation Irrigation' },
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
