import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { currentUser } from '../data/mockData';
import { FiSearch, FiBell, FiMessageCircle, FiHome, FiCompass, FiPlusCircle, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (custom: number) => ({ 
      opacity: 1, 
      y: 0, 
      transition: { 
        delay: 0.1 * custom,
        duration: 0.5,
        ease: "easeOut"
      } 
    })
  };
  
  const mobileNavVariants = {
    hidden: { opacity: 0, x: "100%" },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    exit: {
      opacity: 0,
      x: "100%",
      transition: { duration: 0.3, ease: "easeInOut" }
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center"
        >
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Aureo</h1>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="relative group mr-4">
            <motion.div 
              className="flex items-center bg-gray-100 rounded-full px-3 py-1.5"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FiSearch className="text-gray-500 mr-2" />
              <input 
                type="text" 
                placeholder="Rechercher sur Aureo" 
                className="bg-transparent outline-none border-none w-40 text-sm" 
              />
            </motion.div>
            <div className="absolute w-full h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          </div>
          
          {[FiHome, FiCompass, FiPlusCircle, FiBell, FiMessageCircle].map((Icon, i) => (
            <motion.div 
              key={i}
              custom={i+1}
              variants={navItemVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer text-gray-700 hover:text-indigo-600 transition-colors"
            >
              <Icon size={20} />
            </motion.div>
          ))}
          
          <motion.div 
            className="cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            custom={6}
            variants={navItemVariants}
            initial="hidden"
            animate="visible"
          >
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name}
              className="w-8 h-8 rounded-full border-2 border-indigo-500" 
            />
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-700"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          variants={mobileNavVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="md:hidden bg-white shadow-xl fixed top-14 left-0 right-0 bottom-0 z-50 p-4"
        >
          <div className="flex flex-col space-y-6 p-4">
            <div className="relative mb-6">
              <div className="flex items-center bg-gray-100 rounded-full px-3 py-2">
                <FiSearch className="text-gray-500 mr-2" />
                <input 
                  type="text" 
                  placeholder="Rechercher sur Aureo" 
                  className="bg-transparent outline-none border-none w-full text-sm" 
                />
              </div>
            </div>
            
            {[
              { icon: FiHome, text: "Accueil" },
              { icon: FiCompass, text: "Explorer" },
              { icon: FiPlusCircle, text: "Créer" },
              { icon: FiBell, text: "Notifications" },
              { icon: FiMessageCircle, text: "Messages" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                custom={i+1}
                variants={navItemVariants}
                initial="hidden"
                animate="visible"
                className="flex items-center space-x-4 cursor-pointer text-gray-700 hover:text-indigo-600 transition-colors p-2"
              >
                <item.icon size={22} />
                <span className="font-medium">{item.text}</span>
              </motion.div>
            ))}
            
            <motion.div
              custom={6}
              variants={navItemVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center space-x-3 p-2 border-t border-gray-100 pt-4"
            >
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name}
                className="w-10 h-10 rounded-full border-2 border-indigo-500" 
              />
              <div>
                <p className="font-semibold">{currentUser.name}</p>
                <p className="text-sm text-gray-500">{currentUser.username}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
