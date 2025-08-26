import React from 'react';
import { motion } from 'framer-motion';
import { Story } from '../data/mockData';
import { FiPlus } from 'react-icons/fi';

interface StoryBarProps {
  stories: Story[];
}

const StoryBar: React.FC<StoryBarProps> = ({ stories }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const storyVariants = {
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

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full overflow-x-auto no-scrollbar py-4"
    >
      <div className="flex space-x-4 px-2 min-w-max">
        <motion.div 
          variants={storyVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full relative bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[2px] flex items-center justify-center cursor-pointer">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              <FiPlus size={24} className="text-indigo-600" />
            </div>
          </div>
          <p className="text-xs mt-1 font-medium">Créer</p>
        </motion.div>

        {stories.map((story) => (
          <motion.div 
            key={story.id} 
            variants={storyVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center"
          >
            <div className={`w-16 h-16 rounded-full relative ${
              !story.viewed 
              ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500' 
              : 'bg-gray-300'
            } p-[2px] flex items-center justify-center cursor-pointer`}>
              <div className="w-[95%] h-[95%] rounded-full overflow-hidden border-2 border-white">
                <img 
                  src={story.thumbnail} 
                  alt={story.user.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="text-xs mt-1 font-medium truncate max-w-[4rem]">{story.user.name.split(' ')[0]}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StoryBar;
