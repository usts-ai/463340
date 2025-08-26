import React from 'react';
import { motion } from 'framer-motion';
import { FiTwitter, FiInstagram, FiFacebook, FiYoutube, FiArrowRight } from 'react-icons/fi';

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const footerLinks = [
    {
      title: "Découvrir",
      links: ["Fonctionnalités", "Communauté", "Créateurs", "Tendances"]
    },
    {
      title: "Ressources",
      links: ["Aide", "Support", "Blog", "Développeurs"]
    },
    {
      title: "Entreprise",
      links: ["À propos", "Carrières", "Presse", "Contact"]
    }
  ];

  const socialIcons = [
    { Icon: FiTwitter, color: "hover:text-blue-400" },
    { Icon: FiInstagram, color: "hover:text-pink-500" },
    { Icon: FiFacebook, color: "hover:text-blue-600" },
    { Icon: FiYoutube, color: "hover:text-red-600" }
  ];

  return (
    <footer className="bg-gradient-to-br from-indigo-900/90 via-purple-900/90 to-pink-800/90 text-white py-16">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="container mx-auto px-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <motion.div 
            variants={itemVariants}
            className="col-span-2"
          >
            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-300 via-purple-200 to-pink-200 bg-clip-text text-transparent mb-4">Aureo</h2>
            <p className="text-gray-300 mb-6 max-w-md">
              Redéfinissons la connectivité sociale à travers un design minimaliste et élégant, 
              enrichi par l'intelligence artificielle pour une expérience utilisateur unique.
            </p>
            <motion.div 
              variants={itemVariants}
              className="flex items-center space-x-2 border border-white/30 rounded-lg p-2 w-fit bg-white/5 backdrop-blur-sm mb-6"
            >
              <input 
                type="email" 
                placeholder="Votre email" 
                className="bg-transparent border-none outline-none text-sm" 
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-indigo-900 rounded-md p-1.5"
              >
                <FiArrowRight size={16} />
              </motion.button>
            </motion.div>
            <motion.div 
              variants={itemVariants}
              className="flex space-x-4"
            >
              {socialIcons.map(({ Icon, color }, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`cursor-pointer ${color} transition-colors duration-300`}
                >
                  <Icon size={20} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {footerLinks.map((column, colIndex) => (
            <motion.div 
              key={colIndex}
              variants={itemVariants}
              className="flex flex-col space-y-2"
            >
              <h3 className="font-semibold text-lg mb-2">{column.title}</h3>
              <motion.ul 
                variants={containerVariants}
                className="space-y-2"
              >
                {column.links.map((link, linkIndex) => (
                  <motion.li 
                    key={linkIndex}
                    variants={listItemVariants}
                    custom={linkIndex}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    <a href="#" className="hover:underline underline-offset-2 decoration-pink-400/70">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>

        <motion.div 
          variants={itemVariants}
          className="border-t border-white/20 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400"
        >
          <p>© 2025 Aureo. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
