import React, { Children } from 'react';
import { Link } from 'react-router-dom';
import { PhoneIcon, ClockIcon, MapPinIcon, FacebookIcon, InstagramIcon, ScissorsIcon } from 'lucide-react';
import { motion } from 'framer-motion';
const Footer = () => {
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0
    }
  };
  return <footer className="bg-black text-white pt-12 md:pt-20 pb-6 md:pb-10 border-t border-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      <motion.div className="container mx-auto px-4 relative z-10" initial="hidden" whileInView="visible" viewport={{
      once: true
    }} variants={containerVariants}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="space-y-4 md:space-y-6">
            <div className="flex items-center space-x-2">
              <ScissorsIcon className="h-5 w-5 md:h-6 md:w-6 text-barber-red flex-shrink-0" />
              <span className="font-serif font-bold text-lg md:text-xl tracking-wide">
                CARROLLWOOD
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Tampa's trusted barbers since 1962. Where old-school hospitality
              meets modern precision.
            </p>
            <div className="flex items-center space-x-4">
              <a href="https://facebook.com" aria-label="Facebook" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-barber-red hover:text-white transition-all duration-300">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" aria-label="Instagram" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-barber-red hover:text-white transition-all duration-300">
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4 md:space-y-6">
            <h3 className="text-base md:text-lg font-serif font-bold text-barber-gold tracking-wider uppercase">
              Explore
            </h3>
            <ul className="space-y-2 md:space-y-3">
              {['Home', 'Services', 'About', 'Contact'].map(item => <li key={item}>
                  <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-sm md:text-base text-gray-400 hover:text-white hover:pl-2 transition-all duration-300 inline-block">
                    {item}
                  </Link>
                </li>)}
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div variants={itemVariants} className="space-y-4 md:space-y-6">
            <h3 className="text-base md:text-lg font-serif font-bold text-barber-gold tracking-wider uppercase">
              Hours
            </h3>
            <div className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-400">
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="whitespace-nowrap">Mon - Fri</span>
                <span className="text-white ml-2">9:00 AM - 7:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="whitespace-nowrap">Saturday</span>
                <span className="text-white ml-2">8:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="whitespace-nowrap">Sunday</span>
                <span className="text-barber-red ml-2">Closed</span>
              </div>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants} className="space-y-4 md:space-y-6">
            <h3 className="text-base md:text-lg font-serif font-bold text-barber-gold tracking-wider uppercase">
              Contact
            </h3>
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-start space-x-3 group">
                <PhoneIcon className="h-4 w-4 md:h-5 md:w-5 text-barber-red mt-1 group-hover:text-white transition-colors flex-shrink-0" />
                <p className="text-sm md:text-base text-gray-400 group-hover:text-white transition-colors break-all">
                  (813) 961-8801
                </p>
              </div>
              <div className="flex items-start space-x-3 group">
                <MapPinIcon className="h-4 w-4 md:h-5 md:w-5 text-barber-red mt-1 group-hover:text-white transition-colors flex-shrink-0" />
                <p className="text-sm md:text-base text-gray-400 group-hover:text-white transition-colors">
                  1234 Carrollwood Boulevard
                  <br />
                  Tampa, FL 33618
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className="border-t border-gray-900 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-gray-500 space-y-4 md:space-y-0">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} Carrollwood Barber Shop. All
            rights reserved.
          </p>
          <div className="flex flex-wrap justify-center md:justify-end space-x-4 md:space-x-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </motion.div>
    </footer>;
};
export default Footer;