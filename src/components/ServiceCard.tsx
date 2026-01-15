import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
interface ServiceCardProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  index?: number;
}
const ServiceCard = ({
  title,
  description,
  image,
  imageAlt,
  index = 0
}: ServiceCardProps) => {
  return <motion.div initial={{
    opacity: 0,
    y: 50
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true,
    margin: '-50px'
  }} transition={{
    duration: 0.5,
    delay: index * 0.1
  }} className="group relative h-full">
      <div className="h-full glass-card rounded-sm overflow-hidden flex flex-col transition-all duration-500 hover:border-barber-red/30">
        {image && <div className="relative h-64 overflow-hidden">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <motion.img whileHover={{
          scale: 1.1
        }} transition={{
          duration: 0.7
        }} src={image} alt={imageAlt || title} className="w-full h-full object-cover" />
          </div>}
        <div className="p-8 flex-grow flex flex-col relative">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-barber-red/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <h3 className="text-2xl font-serif font-bold mb-4 text-white group-hover:text-barber-red transition-colors duration-300">
            {title}
          </h3>
          <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
            {description}
          </p>

          <Link to="/services" className="inline-flex items-center text-barber-gold text-sm uppercase tracking-widest font-medium group-hover:text-white transition-colors duration-300">
            Learn More{' '}
            <ArrowRightIcon className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </motion.div>;
};
export default ServiceCard;