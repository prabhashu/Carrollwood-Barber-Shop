import React, { Children, lazy } from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, ClockIcon, MapPinIcon, FacebookIcon, InstagramIcon, MailIcon } from 'lucide-react';
import Button from '../components/Button';
const Contact = () => {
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
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.5
  }} className="w-full bg-barber-black">
      {/* Header */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-barber-black/80 via-barber-black/90 to-barber-black"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }}>
            <span className="text-barber-gold uppercase tracking-[0.3em] text-xs md:text-sm font-medium mb-4 block">
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-7xl font-serif font-bold text-white mb-4 md:mb-6">
              Visit Us
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light px-4">
              We're conveniently located and ready to serve you with our expert
              barber services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Info Cards */}
            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{
            once: true
          }} className="space-y-4 md:space-y-6">
              <motion.div variants={itemVariants} className="glass-card p-6 md:p-8 rounded-sm border-l-4 border-l-barber-red">
                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="bg-barber-red/10 p-2 md:p-3 rounded-full flex-shrink-0">
                    <MapPinIcon className="h-5 w-5 md:h-6 md:w-6 text-barber-red" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif font-bold text-lg md:text-xl text-white mb-2">
                      Location
                    </h3>
                    <p className="text-sm md:text-base text-gray-400 leading-relaxed break-words">
                      Carrollwood Barber Shop
                      <br />
                      1234 Carrollwood Boulevard
                      <br />
                      Tampa, FL 33618
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass-card p-6 md:p-8 rounded-sm border-l-4 border-l-barber-gold">
                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="bg-barber-gold/10 p-2 md:p-3 rounded-full flex-shrink-0">
                    <PhoneIcon className="h-5 w-5 md:h-6 md:w-6 text-barber-gold" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif font-bold text-lg md:text-xl text-white mb-2">
                      Contact
                    </h3>
                    <p className="text-sm md:text-base text-gray-400 mb-2 break-all">
                      <a href="tel:8139618801" className="hover:text-white transition-colors">
                        (813) 961-8801
                      </a>
                    </p>
                    <p className="text-sm md:text-base text-gray-400 break-all">
                      <a href="mailto:info@carrollwoodbarber.com" className="hover:text-white transition-colors">
                        info@carrollwoodbarber.com
                      </a>
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass-card p-6 md:p-8 rounded-sm border-l-4 border-l-white">
                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="bg-white/10 p-2 md:p-3 rounded-full flex-shrink-0">
                    <ClockIcon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                  </div>
                  <div className="min-w-0 w-full">
                    <h3 className="font-serif font-bold text-lg md:text-xl text-white mb-2">
                      Hours
                    </h3>
                    <div className="text-sm md:text-base text-gray-400 space-y-1">
                      <p className="flex justify-between">
                        <span>Mon - Fri:</span>{' '}
                        <span className="text-white ml-2">9am - 7pm</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Saturday:</span>{' '}
                        <span className="text-white ml-2">8am - 5pm</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Sunday:</span>{' '}
                        <span className="text-barber-red ml-2">Closed</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex space-x-4 pt-4">
                <a href="https://facebook.com" aria-label="Facebook" className="glass-card p-3 md:p-4 rounded-full hover:bg-barber-red hover:border-barber-red transition-all duration-300 group">
                  <FacebookIcon className="h-5 w-5 md:h-6 md:w-6 text-gray-400 group-hover:text-white" />
                </a>
                <a href="https://instagram.com" aria-label="Instagram" className="glass-card p-3 md:p-4 rounded-full hover:bg-barber-red hover:border-barber-red transition-all duration-300 group">
                  <InstagramIcon className="h-5 w-5 md:h-6 md:w-6 text-gray-400 group-hover:text-white" />
                </a>
                <a href="mailto:info@carrollwoodbarber.com" aria-label="Email" className="glass-card p-3 md:p-4 rounded-full hover:bg-barber-red hover:border-barber-red transition-all duration-300 group">
                  <MailIcon className="h-5 w-5 md:h-6 md:w-6 text-gray-400 group-hover:text-white" />
                </a>
              </motion.div>
            </motion.div>

            {/* Google Map */}
            <motion.div initial={{
            opacity: 0,
            x: 50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="h-[400px] md:h-[600px] glass-card rounded-sm overflow-hidden relative">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3523.9234567890123!2d-82.5!3d28.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDAwJzAwLjAiTiA4MsKwMzAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus" width="100%" height="100%" style={{
              border: 0
            }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Carrollwood Barber Shop Location" className="grayscale contrast-125 brightness-90"></iframe>

              {/* Directions Overlay */}
              <div className="absolute bottom-0 left-0 right-0 glass-nav p-4 md:p-6 border-t border-gray-800">
                <h3 className="font-serif font-bold text-white mb-2 md:mb-3 text-sm md:text-base">
                  Getting Here
                </h3>
                <ul className="text-xs md:text-sm text-gray-400 space-y-1 md:space-y-2">
                  <li className="flex items-start">
                    <span className="text-barber-gold mr-2 flex-shrink-0">
                      •
                    </span>{' '}
                    <span>From Downtown: I-275 N to Carrollwood exit</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-barber-gold mr-2 flex-shrink-0">
                      •
                    </span>{' '}
                    <span>From Westchase: East on Gunn Hwy</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* FAQ / Extra Info */}
          <div className="mt-16 md:mt-24 text-center max-w-3xl mx-auto px-4">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }}>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4 md:mb-6">
                Walk-Ins Welcome
              </h2>
              <p className="text-sm md:text-base text-gray-400 mb-6 md:mb-8 leading-relaxed">
                No appointment necessary! We operate on a first-come,
                first-served basis, just like barber shops should. Our efficient
                team keeps waiting times reasonable, and we're always happy to
                provide you with an estimate upon arrival.
              </p>
              <Button onClick={() => window.location.href = 'tel:8139618801'} variant="gold">
                Call (813) 961-8801
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>;
};
export default Contact;