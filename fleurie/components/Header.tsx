'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Header() {
  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.header 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md shadow-sm"
    >
      <motion.div variants={itemVariants} className="flex items-center">
        <Image 
          src="/img/fleurie.png" 
          alt="Fleurie Santé Logo" 
          width={100} 
          height={50} 
          priority 
          className="object-contain"
        />
      </motion.div>

      <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700 mx-auto">
        {['ACCUEIL', 'PRODUIT', 'A PROPOS', 'FAQ'].map((item) => (
          <motion.div key={item} variants={itemVariants}>
            <Link 
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className="relative hover:text-pink-600 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-pink-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </Link>
          </motion.div>
        ))}
      </nav>

      {/* Espace réservé pour équilibrer le layout si nécessaire, ou bouton d'action */}
      <motion.div variants={itemVariants} className="w-[100px] hidden md:block"></motion.div>
    </motion.header>
  );
}
