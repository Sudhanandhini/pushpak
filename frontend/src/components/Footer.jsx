import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpg'

export default function Footer() {
  return (
    <footer className="bg-[#2a3340] text-gray-300">
      {/* Top band */}
      <div className="bg-[#f2854a] py-3">
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-display italic text-white text-[15px]">
            "Building the future with precision and expertise"
          </p>
          <Link
            to="/contact"
            className="text-white border border-white px-5 py-1.5 text-[13px] font-body tracking-wide hover:bg-white hover:text-[#f2854a] transition-colors rounded-sm"
          >
            Start a Project →
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Pushpak Associates" className="h-12 w-auto brightness-0 invert opacity-90" />
            <div>
              <div className="font-display font-bold text-white text-[16px]">PUSHPAK</div>
              <div className="text-[#f2854a] text-[10px] tracking-[0.2em] font-body">ASSOCIATES</div>
            </div>
          </div>
          <p className="text-[13.5px] leading-relaxed text-gray-400 mt-3">
            Established in 2014, delivering excellence in external development, fabrication,
            and MEP services across Bangalore's premier properties.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-display font-semibold text-[15px] mb-4 pb-2 border-b border-gray-600">
            Quick Links
          </h4>
          <ul className="space-y-2.5">
            {[
              ['/', 'Home'],
              ['/about', 'About Us'],
              ['/projects', 'Projects'],
              ['/gallery', 'Gallery'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-gray-400 hover:text-[#f2854a] transition-colors text-[13.5px] flex items-center gap-2"
                >
                  <span className="text-[#f2854a] text-[10px]">▸</span> {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-display font-semibold text-[15px] mb-4 pb-2 border-b border-gray-600">
            Our Services
          </h4>
          <ul className="space-y-2.5">
            {[
              'External Development',
              'Fabrication Works',
              'MEP & Plumbing',
              'Irrigation Systems',
              'Landscape & Parks',
              'Civil Finishes',
            ].map(s => (
              <li key={s} className="text-gray-400 text-[13.5px] flex items-center gap-2">
                <span className="text-[#f2854a] text-[10px]">▸</span> {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-display font-semibold text-[15px] mb-4 pb-2 border-b border-gray-600">
            Contact Us
          </h4>
          <address className="not-italic space-y-3 text-[13.5px] text-gray-400">
            <p className="flex gap-2">
              <span className="text-[#f2854a] mt-0.5">📍</span>
             No-4,1st Floor, Sai Sumukha Sterling Building, Dasarahalli Main Road, Hebbal, Banglore-560024
            </p>
            <p className="flex gap-2 items-center">
              <span className="text-[#f2854a]">📞</span>
              <a href="tel:9743073173" className="hover:text-[#f2854a] transition-colors">
                9743073173
              </a>
            </p>
            <p className="flex gap-2 items-center">
              <span className="text-[#f2854a]">✉</span>
              <a href="mailto:karthik@pushpakassociates.in" className="hover:text-[#f2854a] transition-colors break-all">
                karthik@pushpakassociates.in
              </a>
            </p>
            {/* <p className="flex gap-2 items-center">
              <span className="text-[#f2854a]">🌐</span>
              <a href="https://www.pushpakassociates.in" target="_blank" rel="noreferrer" className="hover:text-[#f2854a] transition-colors">
                www.pushpakassociates.in
              </a>
            </p> */}
          </address>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 py-4">
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-gray-500">
          <span>© {new Date().getFullYear()} Pushpak Associates. All rights reserved.</span>
            <span>Developed by <a href="https://www.sunsys.in" target="_blank" rel="noreferrer" className="hover:text-[#f2854a] transition-colors">
              Sunsys Technologies
            </a></span>
          {/* <span>GSTIN: 29AFLPY5521J1ZR</span> */}
        </div>
      </div>
    </footer>
  )
}
