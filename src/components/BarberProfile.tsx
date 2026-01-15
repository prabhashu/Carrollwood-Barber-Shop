import React from 'react';
import { motion } from 'framer-motion';
import { InstagramIcon } from 'lucide-react';
interface BarberProfileProps {
  name: string;
  title: string;
  years: string;
  description: string;
  image?: string;
  index?: number;
}
const BarberProfile = ({
  name,
  title,
  years,
  description,
  image,
  index = 0
}: BarberProfileProps) => {
  return <motion.div initial={{
    opacity: 0,
    y: 30
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true
  }} transition={{
    duration: 0.5,
    delay: index * 0.1
  }} className="group">
      <div className="relative mb-6 overflow-hidden rounded-sm">
        <div className="aspect-[3/4] overflow-hidden bg-gray-900">
          <img src={image || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} alt={`${name}, ${title}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
        </div>

        {/* Overlay with Social */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <motion.a href="#" whileHover={{
          scale: 1.2,
          rotate: 5
        }} className="text-white hover:text-barber-red transition-colors">
            <InstagramIcon className="h-8 w-8" />
          </motion.a>
        </div>

        {/* Floating Name Card */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <div className="glass-nav p-4 text-center border-t-2 border-barber-red">
            <h3 className="text-xl font-serif font-bold text-white">{name}</h3>
            <p className="text-barber-gold text-xs uppercase tracking-widest mt-1">
              {title}
            </p>
          </div>
        </div>
      </div>

      <div className="text-center px-2">
        <p className="text-gray-500 text-sm mb-3 italic">{years}</p>
        <p className="text-gray-400 leading-relaxed text-sm">{description}</p>
      </div>
    </motion.div>;
};
export default BarberProfile;