import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About us', path: '/about-us' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Work', path: '/work' },
    { name: 'Blog', path: '/blog' },
  ]

  return (
    <nav className="bg-black py-5 text-white sticky top-0 z-50">
      <div className="container flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold">
          {`{Finsweet`}
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-10">
          <div className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                className={({ isActive }) => 
                  `text-base font-medium transition-colors ${isActive ? "text-white" : "text-gray-400 hover:text-white"}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
          
          <Link 
            to="/contact-us" 
            className="px-10 py-3 border border-gray-500 rounded-full text-white font-medium hover:bg-white hover:text-black transition-all"
          >
            Contact us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden p-2 text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-black border-t border-gray-800 px-6 py-8 absolute w-full left-0 animate-fade-in">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => 
                  `text-xl font-medium transition-colors ${isActive ? "text-yellow" : "text-gray-400"}`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link 
              to="/contact-us" 
              onClick={() => setIsOpen(false)}
              className="px-8 py-4 border border-white rounded-full text-white font-bold text-center hover:bg-white hover:text-black transition-all"
            >
              Contact us
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar




