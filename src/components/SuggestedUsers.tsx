import React from 'react';
import { motion } from 'framer-motion';
import { User } from '../data/mockData';

interface SuggestedUsersProps {
  users: User[];
}

const SuggestedUsers: React.FC<SuggestedUsersProps> = ({ users }) => {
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
    hidden: { opacity: 0, x: 20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl p-4 shadow-lg"
    >
      <h3 className="font-semibold mb-4 text-gray-800">Suggestions pour vous</h3>
      
      {users.map((user) => (
        <motion.div 
          key={user.id} 
          variants={itemVariants}
          className="flex items-center justify-between mb-4"
        >
          <div className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mr-3"
            >
              <img 
                src={user.avatar} 
                alt={user.name}
                className="w-9 h-9 rounded-full"
              />
            </motion.div>
            <div>
              <p className="font-medium text-sm">{user.name}</p>
              <p className="text-xs text-gray-500">{user.username}</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Suivre
          </motion.button>
        </motion.div>
      ))}
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="text-xs text-gray-500 font-medium w-full text-center pt-2 border-t border-gray-100"
      >
        Voir plus de suggestions
      </motion.button>
    </motion.div>
  );
};

export default SuggestedUsers;
