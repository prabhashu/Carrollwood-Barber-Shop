import React from 'react';
import { motion } from 'framer-motion';
import { CheckIcon } from 'lucide-react';
interface ServiceDetailProps {
  title: string;
  subtitle: string;
  description: string;
  expectation: string;
  image?: string;
  imageAlt?: string;
  isReversed?: boolean;
  index?: number;
}
const ServiceDetail = ({
  title,
  subtitle,
  description,
  expectation,
  image,
  imageAlt,
  isReversed = false,
  index = 0
}: ServiceDetailProps) => {
  return <div className="py-20 border-b border-gray-800 last:border-b-0">
      <div className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
        {/* Image Section */}
        <motion.div className="lg:w-1/2 w-full" initial={{
        opacity: 0,
        x: isReversed ? 50 : -50
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: true,
        margin: '-100px'
      }} transition={{
        duration: 0.8
      }}>
          <div className="relative">
            <div className="absolute -inset-4 border border-barber-gold/30 opacity-50 rounded-sm translate-x-2 translate-y-2"></div>
            <div className="relative h-[400px] overflow-hidden rounded-sm shadow-2xl shadow-black/50">
              <img src={image} alt={imageAlt || title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>
        </motion.div>

        {/* Content Section */}
        <motion.div className="lg:w-1/2 w-full" initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true,
        margin: '-100px'
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }}>
          <div className="flex items-center space-x-4 mb-4">
            <span className="h-[1px] w-12 bg-barber-red"></span>
            <span className="text-barber-gold uppercase tracking-widest text-sm font-medium">
              Service 0{index + 1}
            </span>
          </div>

          <h2 className="text-4xl font-serif font-bold text-white mb-2">
            {title}
          </h2>
          <h3 className="text-xl text-gray-400 font-light italic mb-6">
            {subtitle}
          </h3>

          <p className="mb-8 text-gray-300 leading-relaxed text-lg">
            {description}
          </p>

          <div className="glass-card p-6 rounded-sm border-l-4 border-l-barber-red">
            <h4 className="font-serif font-bold text-white mb-3 flex items-center">
              <CheckIcon className="h-5 w-5 text-barber-red mr-2" />
              What to Expect
            </h4>
            <p className="text-gray-400">{expectation}</p>
          </div>
        </motion.div>
      </div>
    </div>;
};
export default ServiceDetail;