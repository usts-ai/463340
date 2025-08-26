import React from 'react';
import { motion } from 'framer-motion';

interface Trend {
  id: number;
  tag: string;
  posts: string;
}

interface TrendingProps {
  trends: Trend[];
}

const Trending: React.FC<TrendingProps> = ({ trends }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0,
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
      className="bg-white rounded-xl p-4 shadow-lg mb-6"
    >
      <h3 className="font-semibold mb-3 text-gray-800">Tendances</h3>
      
      {trends.map((trend) => (
        <motion.div 
          key={trend.id} 
          variants={itemVariants}
          whileHover={{ x: 3 }}
          className="mb-3 cursor-pointer"
        >
          <div className="flex justify-between items-center">
            <p className="font-medium text-indigo-600">{trend.tag}</p>
            <p className="text-xs text-gray-500">{trend.posts} posts</p>
          </div>
        </motion.div>
      ))}
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="text-xs text-gray-500 font-medium w-full text-center pt-2 border-t border-gray-100 mt-2"
      >
        Voir plus de tendances
      </motion.button>
    </motion.div>
  );
};

export default Trending;
