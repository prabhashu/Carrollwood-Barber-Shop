import React from 'react';
import { motion } from 'framer-motion';
import BarberProfile from '../components/BarberProfile';
import Button from '../components/Button';
const About = () => {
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
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1512690459411-b9245aed614b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20"></div>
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
            <span className="text-barber-gold uppercase tracking-[0.3em] text-sm font-medium mb-4 block">
              Since 1962
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
              Our Story
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
              Over five decades of community service, tradition, and excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-16 items-center mb-24">
            <motion.div className="md:w-1/2" initial={{
            opacity: 0,
            x: -50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }}>
              <h2 className="text-4xl font-serif font-bold text-white mb-8 relative inline-block">
                Founded on Tradition
                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-barber-red"></span>
              </h2>
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-light">
                <p>
                  Carrollwood Barber Shop opened its doors in 1962 with a simple
                  mission: to provide exceptional haircuts and genuine
                  hospitality to our Tampa neighbors. What started as a small
                  neighborhood shop has grown into a beloved community
                  institution, serving multiple generations of families who
                  trust us with their most essential looks.
                </p>
                <p>
                  Our founder, Tony Martinez, brought old-world barbering
                  traditions to Carrollwood with a vision of creating more than
                  just a place to get a haircut. He wanted to build a gathering
                  place where men could relax, catch up on local news, and leave
                  looking and feeling their best. That spirit continues today in
                  every interaction with our customers.
                </p>
              </div>
            </motion.div>

            <motion.div className="md:w-1/2" initial={{
            opacity: 0,
            x: 50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }}>
              <div className="relative">
                <div className="absolute -inset-4 border-2 border-barber-gold/20 rounded-sm translate-x-4 translate-y-4"></div>
                <img src="https://images.unsplash.com/photo-1532710093739-9470acff878f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Vintage Barber Shop" className="rounded-sm shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
            </motion.div>
          </div>

          {/* Meet Our Barbers */}
          <div className="mb-24">
            <motion.div className="text-center mb-16" initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }}>
              <h2 className="text-4xl font-serif font-bold text-white mb-6">
                Meet Our Master Barbers
              </h2>
              <p className="text-lg text-gray-400 max-w-3xl mx-auto font-light">
                Our team combines decades of experience with ongoing education
                in the latest techniques and trends.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <BarberProfile index={0} name="Mike Rodriguez" title="Lead Barber" years="18 years with us" description="Mike specializes in modern fades and has trained numerous barbers throughout Tampa. His attention to detail and friendly demeanor make him a favorite." image="https://images.unsplash.com/photo-1567894340315-735d7c361db0?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80" />

              <BarberProfile index={1} name="Carlos Hernandez" title="Master Barber" years="12 years with us" description="Carlos is our go-to for classic cuts and traditional shaves. His steady hands and patient approach make him especially popular with our younger customers." image="https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80" />

              <BarberProfile index={2} name="Danny Chen" title="Barber" years="8 years with us" description="Danny brings creativity and precision to contemporary styles. He stays current with the latest trends while maintaining the quality standards that define our shop." image="https://images.unsplash.com/photo-1582893561942-d61adcb2e534?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80" />
            </div>
          </div>

          {/* Family Tradition & Community */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <motion.div className="glass-card p-10 rounded-sm border-t-4 border-barber-red" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }}>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">
                A Family-Friendly Tradition
              </h3>
              <p className="text-gray-400 leading-relaxed">
                We've had the honor of giving countless "first haircuts" to
                nervous toddlers, helping teenagers prepare for prom, and
                ensuring grooms look their best on their wedding day. We've seen
                customers grow up, start families, and bring their children to
                sit in the same chairs where they got their first professional
                haircut.
              </p>
            </motion.div>

            <motion.div className="glass-card p-10 rounded-sm border-t-4 border-barber-gold" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }}>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">
                Community Involvement
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Carrollwood Barber Shop is proud to support local schools,
                sports teams, and community events. We sponsor Little League
                teams, participate in charity drives, and regularly donate
                services to community fundraisers. When you choose us, you're
                supporting a business that gives back to the neighborhood we all
                call home.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-barber-red relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Experience Our Tradition of Excellence
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Visit us today and see why generations of Tampa families have
            trusted us with their grooming needs.
          </p>
          <Button to="/contact" variant="outline" className="border-white text-white hover:bg-white hover:text-barber-red">
            Find Our Location
          </Button>
        </div>
      </section>
    </motion.div>;
};
export default About;