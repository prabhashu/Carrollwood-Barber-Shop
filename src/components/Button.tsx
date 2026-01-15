import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'gold';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}
const Button = ({
  children,
  to,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button'
}: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 text-xs md:text-sm font-medium tracking-widest uppercase transition-all duration-300 whitespace-nowrap';
  const variantStyles = {
    primary: 'bg-barber-red text-white hover:bg-red-900 border border-transparent shadow-lg shadow-red-900/20',
    outline: 'bg-transparent border border-white text-white hover:bg-white hover:text-barber-black',
    gold: 'bg-barber-gold text-white hover:bg-amber-700 border border-transparent shadow-lg shadow-orange-900/20'
  };
  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${className}`;
  const buttonVariants = {
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.2
      }
    },
    tap: {
      scale: 0.98,
      transition: {
        duration: 0.1
      }
    }
  };
  if (to) {
    return <Link to={to}>
        <motion.div className={combinedStyles} variants={buttonVariants} whileHover="hover" whileTap="tap">
          {children}
        </motion.div>
      </Link>;
  }
  return <motion.button onClick={onClick} className={combinedStyles} type={type} variants={buttonVariants} whileHover="hover" whileTap="tap">
      {children}
    </motion.button>;
};
export default Button;