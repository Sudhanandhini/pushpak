import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/logo.jpg'

const links = [
  { to: '/',         label: 'Home' },
  { to: '/about',    label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/gallery',  label: 'Gallery' },
  { to: '/contact',  label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const { pathname }              = useLocation()
  const isHome                    = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  const transparent = isHome && !scrolled && !menuOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        transparent
          ? 'bg-transparent'
          : 'bg-white shadow-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-[96px]">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Pushpak Associates Logo"
            className="h-20 w-auto object-contain"
          />
          <div className="leading-tight">
            <div
              className={`font-display font-bold text-[32px] tracking-wide transition-colors ${
                transparent ? 'text-white' : 'text-[#3d4a56]'
              }`}
            >
              PUSHPAK
            </div>
            <div
              className={`text-[20px] font-body tracking-[0.2em] uppercase transition-colors ${
                transparent ? 'text-[#f2854a]' : 'text-[#f2854a]'
              }`}
            >
              ASSOCIATES
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `relative px-4 py-2 text-[16px] font-body font-medium tracking-wide transition-colors group ${
                  isActive
                    ? 'text-[#f2854a]'
                    : transparent
                    ? 'text-white hover:text-[#f2854a]'
                    : 'text-[#3d4a56] hover:text-[#f2854a]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-[2px] bg-[#f2854a] rounded-full transition-transform origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="ml-4 btn-orange text-[16px]"
          >
            Get in Touch
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className={`md:hidden p-2 transition-colors ${transparent ? 'text-white' : 'text-[#3d4a56]'}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-[5px]">
            <span className={`block h-[2px] bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block h-[2px] bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-[2px] bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `block px-6 py-3.5 text-[16px] font-body font-medium border-b border-gray-50 transition-colors ${
                isActive ? 'text-[#f2854a] bg-orange-50' : 'text-[#3d4a56] hover:text-[#f2854a]'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
        <div className="px-6 py-4">
          <Link to="/contact" className="btn-orange block text-center text-[16px]">
            Get in Touch
          </Link>
        </div>
      </div>
    </header>
  )
}
