import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon, ScissorsIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);
  const navLinks = [{
    name: 'Home',
    path: '/'
  }, {
    name: 'Services',
    path: '/services'
  }, {
    name: 'About',
    path: '/about'
  }, {
    name: 'Contact',
    path: '/contact'
  }];
  return <motion.nav initial={{
    y: -100
  }} animate={{
    y: 0
  }} transition={{
    duration: 0.6,
    ease: 'easeOut'
  }} className={`fixed w-full z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'glass-nav py-2 md:py-3' : 'bg-transparent py-4 md:py-6'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 md:space-x-3 group">
            <div className="bg-barber-red p-1.5 md:p-2 rounded-full group-hover:bg-white transition-colors duration-300">
              <ScissorsIcon className="h-4 w-4 md:h-5 md:w-5 text-white group-hover:text-barber-red transition-colors duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-base md:text-xl tracking-wide text-white leading-none">
                CARROLLWOOD
              </span>
              <span className="text-[8px] md:text-[10px] tracking-[0.2em] text-barber-gold uppercase">
                Barber Shop
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 lg:space-x-8 items-center">
            {navLinks.map(link => <Link key={link.name} to={link.path} className="relative text-xs lg:text-sm uppercase tracking-widest font-medium text-gray-300 hover:text-white transition-colors py-2">
                {link.name}
                {location.pathname === link.path && <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-[2px] bg-barber-red" />}
              </Link>)}
            <motion.a whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} href="tel:8139618801" className="px-4 lg:px-5 py-2 border border-barber-gold text-barber-gold text-xs lg:text-sm uppercase tracking-wider hover:bg-barber-gold hover:text-white transition-all duration-300 rounded-sm whitespace-nowrap">
              Book Now
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none p-2" aria-label="Toggle menu">
              {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} transition={{
        duration: 0.3
      }} className="md:hidden glass-nav border-t border-gray-800 overflow-hidden">
            <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              {navLinks.map((link, index) => <motion.div key={link.name} initial={{
            x: -20,
            opacity: 0
          }} animate={{
            x: 0,
            opacity: 1
          }} transition={{
            delay: index * 0.1
          }}>
                  <Link to={link.path} className={`block text-lg font-serif tracking-wide ${location.pathname === link.path ? 'text-barber-red' : 'text-gray-300'}`} onClick={() => setIsMenuOpen(false)}>
                    {link.name}
                  </Link>
                </motion.div>)}
              <motion.div initial={{
            x: -20,
            opacity: 0
          }} animate={{
            x: 0,
            opacity: 1
          }} transition={{
            delay: 0.4
          }} className="pt-4 border-t border-gray-800">
                <a href="tel:8139618801" className="block w-full text-center bg-barber-red text-white py-3 uppercase tracking-widest font-medium text-sm" onClick={() => setIsMenuOpen(false)}>
                  Call to Book
                </a>
              </motion.div>
            </div>
          </motion.div>}
      </AnimatePresence>
    </motion.nav>;
};
export default Navbar;