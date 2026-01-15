import React from 'react';
import { motion } from 'framer-motion';
import ServiceDetail from '../components/ServiceDetail';
import Button from '../components/Button';
const Services = () => {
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
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1622286342621-4bd786c2447c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20 fixed-bg"></div>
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
              Precision & Style
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">
              Our Services
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
              Combining traditional techniques with modern styles to deliver
              exceptional grooming services for every client.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Content */}
      <section className="pb-24 bg-barber-black">
        <div className="container mx-auto px-4">
          <ServiceDetail index={0} title="Men's Haircuts" subtitle="Classic Meets Contemporary" description="At Carrollwood Barber Shop, we understand that a great haircut isn't just about looking good; it's about feeling confident. Our experienced barbers combine traditional techniques with modern styles to deliver the exact look you're looking for. From classic cuts like traditional side parts, crew cuts, or businessman's trims to modern fades and tapers, we'll customize your style to match your personality and professional needs." expectation="Each haircut begins with a consultation to understand your vision. We'll discuss length, style preferences, and maintenance requirements before starting. Our attention to detail means every line is crisp, every blend is smooth, and every customer leaves satisfied." image="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1474&q=80" imageAlt="Barber performing classic men's haircut" />

          <ServiceDetail index={1} title="Beard Grooming" subtitle="Precision You Can See" description="A well-groomed beard makes all the difference. Our barbers don't just trim, we sculpt, shape, and define your facial hair to complement your features and enhance your style. Whether you're maintaining a full beard or keeping stubble neat, we'll shape your facial hair to perfection using professional-grade tools and techniques to ensure even length, clean lines, and a polished appearance that lasts." expectation="We start by assessing your beard's growth pattern and your desired style. Our experienced hands work carefully to create symmetry and definition while maintaining the natural character of your facial hair." image="https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" imageAlt="Professional beard trim" isReversed={true} />

          <ServiceDetail index={2} title="Hot Towel Shaves" subtitle="The Ultimate Grooming Experience" description="Experience the luxury of a traditional hot towel shave at Carrollwood Barber Shop. This time-honored service combines relaxation with precision for the smoothest shave you've ever had. Our hot towel shave begins with steam to open your pores and soften your beard, followed by a rich lather application and expert razor work. The result is an incredibly close, comfortable shave that leaves your skin feeling refreshed and looking impeccable." expectation="Plan for 30-45 minutes of pure relaxation. Our skilled barbers take the time to ensure safety and comfort, delivering results that last. Many customers make this a regular ritual for special occasions or to treat themselves to a special treat." image="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" imageAlt="Traditional hot towel shave" />

          <ServiceDetail index={3} title="Kids' Haircuts" subtitle="Making First Impressions Great" description="We know that bringing kids to the barber shop can be an adventure. That's why we've created a welcoming, patient environment where young customers feel comfortable and parents feel confident. Our barbers are experienced in working with children of all ages, from toddlers getting their first haircut to teenagers wanting the latest styles. We take the time needed to ensure each child feels at ease, whether they're chatty and excited or a bit nervous about the experience." expectation="We encourage parents to stay close, especially for younger children. Our barbers explain what they're doing and work at a pace that keeps kids comfortable. We also offer flexible scheduling to work around nap times and school schedules." image="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" imageAlt="Child getting haircut" isReversed={true} />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-barber-gray relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-barber-red to-transparent"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5
        }}>
            <h2 className="text-3xl font-serif font-bold text-white mb-6">
              Ready to Experience Our Services?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Walk in today or give us a call to check current wait times.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button to="/contact" variant="primary">
                Find Our Location
              </Button>
              <Button onClick={() => window.location.href = 'tel:8139618801'} variant="outline">
                Call (813) 961-8801
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>;
};
export default Services;