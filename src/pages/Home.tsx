import React, { Children } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PhoneIcon, ScissorsIcon, ClockIcon, StarIcon, UsersIcon, ChevronDownIcon } from 'lucide-react';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
const Home = () => {
  const {
    scrollY
  } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.5
  }} className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{
        y: y1
      }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Barber Shop Interior" className="w-full h-full object-cover" />
        </motion.div>

        <div className="container mx-auto px-4 relative z-20 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }}>
            <span className="inline-block py-1 px-3 border border-barber-gold/50 rounded-full text-barber-gold text-xs uppercase tracking-[0.3em] mb-4 md:mb-6 backdrop-blur-sm">
              Est. 1962
            </span>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-4 md:mb-6 leading-tight px-4">
              Carrollwood's <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
                Trusted Barbers
              </span>
            </h1>
            <p className="text-base md:text-xl text-gray-300 max-w-2xl mx-auto mb-8 md:mb-10 font-light leading-relaxed px-4">
              Where Tampa's finest haircuts meet old-school hospitality. Classic
              cuts, modern fades, and the perfect shave.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center px-4">
              <Button to="/services" variant="primary">
                Our Services
              </Button>
              <Button to="/contact" variant="outline">
                Book Appointment
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div style={{
        opacity
      }} className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white z-20 animate-bounce hidden md:block">
          <ChevronDownIcon className="h-8 w-8 opacity-50" />
        </motion.div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-barber-black relative">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Why Choose Us?
            </h2>
            <div className="w-24 h-1 bg-barber-red mx-auto"></div>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{
          once: true
        }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[{
            icon: ScissorsIcon,
            title: 'Decades of Experience',
            desc: 'Master barbers perfecting their craft for generations.'
          }, {
            icon: ClockIcon,
            title: 'Walk-Ins Welcome',
            desc: "No appointment stress, walk in when it's convenient."
          }, {
            icon: UsersIcon,
            title: 'Every Age & Style',
            desc: 'From first haircuts to classic trims, we cover it all.'
          }, {
            icon: StarIcon,
            title: 'Local Favorite',
            desc: 'Trusted by Tampa families who know quality.'
          }].map((item, index) => <motion.div key={index} variants={itemVariants} className="glass-card p-6 md:p-8 text-center rounded-sm hover:bg-white/5 transition-colors duration-300 group">
                <div className="bg-barber-red/10 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:bg-barber-red transition-colors duration-300">
                  <item.icon className="h-7 w-7 md:h-8 md:w-8 text-barber-red group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg md:text-xl font-serif font-bold text-white mb-2 md:mb-3">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-gray-400">
                  {item.desc}
                </p>
              </motion.div>)}
          </motion.div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-16 md:py-24 bg-barber-gray relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-barber-black/50 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-barber-red/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-barber-gold uppercase tracking-widest font-medium text-xs md:text-sm mb-2 block">
                Our Expertise
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 md:mb-6">
                Premium Grooming Services
              </h2>
              <p className="text-base md:text-xl text-gray-400 font-light">
                Precision cuts and friendly service that have made us
                Carrollwood's premier barber shop.
              </p>
            </div>
            <div className="w-full md:w-auto">
              <Button to="/services" variant="outline" className="w-full md:w-auto">
                View All Services
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <ServiceCard index={0} title="Expert Fade Cuts" description="From high fades to skin fades, mid fades to taper cuts, we'll customize your style to match your personality." image="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" imageAlt="Fade Cut" />
            <ServiceCard index={1} title="Classic Haircuts" description="Timeless styles that never go out of fashion, delivered with precision and attention to detail." image="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" imageAlt="Classic Haircut" />
            <ServiceCard index={2} title="Hot Towel Shaves" description="Experience the luxury of a traditional hot towel shave for the smoothest result you've ever had." image="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" imageAlt="Hot Towel Shave" />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Barber Shop Tools" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-barber-red/90 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{
          opacity: 0,
          scale: 0.9
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }}>
            <h2 className="text-3xl md:text-6xl font-serif font-bold text-white mb-6 md:mb-8 px-4">
              Ready to Look Your Best?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center mb-8 md:mb-10 space-y-2 sm:space-y-0 sm:space-x-3">
              <PhoneIcon className="h-6 w-6 md:h-8 md:w-8 text-barber-gold" />
              <a href="tel:8139618801" className="text-2xl md:text-4xl font-bold text-white tracking-tight hover:text-barber-gold transition-colors break-all">
                (813) 961-8801
              </a>
            </div>
            <p className="text-base md:text-xl text-gray-200 mb-8 md:mb-10 tracking-wide uppercase px-4">
              Open Monday-Saturday | Walk-ins Welcome
            </p>
            <Button to="/contact" variant="gold">
              Find Our Location
            </Button>
          </motion.div>
        </div>
      </section>
    </motion.div>;
};
export default Home;