import React, { useState, useEffect } from 'react';
import logo from '../assets/BeyzaCo.png';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll durumunu takip et
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <header
      className={`bg-white-custom text-black sticky top-0 z-50 transition-shadow duration-300 ${
        isScrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#hero" onClick={(e) => handleClick(e, 'hero')}>
          <img src={logo} alt="Logo" className="h-10 w-auto" />
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6 text-md-custom">
          <a
            href="#hero"
            onClick={(e) => handleClick(e, 'hero')}
            className="text-green-custom hover:underline"
          >
            Home
          </a>
          <a
            href="#features"
            onClick={(e) => handleClick(e, 'features')}
            className="text-green-custom hover:underline"
          >
            Features
          </a>
          <a
            href="#testimonials"
            onClick={(e) => handleClick(e, 'testimonials')}
            className="text-green-custom hover:underline"
          >
            Testimonials
          </a>
          <a
            href="#cta"
            onClick={(e) => handleClick(e, 'cta')}
            className="text-green-custom hover:underline"
          >
            Try Now
          </a>
        </nav>

        <div className="hidden md:block">
          <button className="bg-green-300-custom w-40 font-semibold text-white text-sm px-5 py-3.5 rounded-lg hover:bg-green-400">
            Try for Free
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <XMarkIcon className="h-6 w-6 text-green-custom" />
            ) : (
              <Bars3Icon className="h-6 w-6 text-green-custom" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4">
          <nav className="flex flex-col space-y-4 text-md-custom">
            <a
              href="#hero"
              onClick={(e) => handleClick(e, 'hero')}
              className="text-green-custom"
            >
              Home
            </a>
            <a
              href="#features"
              onClick={(e) => handleClick(e, 'features')}
              className="text-green-custom"
            >
              Features
            </a>
            <a
              href="#testimonials"
              onClick={(e) => handleClick(e, 'testimonials')}
              className="text-green-custom"
            >
              Testimonials
            </a>
            <a
              href="#cta"
              onClick={(e) => handleClick(e, 'cta')}
              className="text-green-custom"
            >
              Try Now
            </a>
            <button className="bg-green-300-custom w-full font-semibold text-white text-sm px-5 py-3.5 rounded-lg">
              Try for Free
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
