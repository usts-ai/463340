import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface StatsData {
  id: number;
  month: string;
  engagement: number;
}

interface EngagementStatsProps {
  data: StatsData[];
}

const EngagementStats: React.FC<EngagementStatsProps> = ({ data }) => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const maxEngagement = Math.max(...data.map(item => item.engagement));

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

  const barVariants = {
    hidden: { height: 0 },
    visible: (height: number) => ({
      height: `${height}%`,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      }
    })
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="bg-white rounded-xl p-4 shadow-lg mb-6"
    >
      <h3 className="font-semibold mb-4 text-gray-800">Engagement</h3>
      
      <div className="flex items-end justify-between h-40 pb-1 pt-4 px-2">
        {data.map((item) => {
          // Calculate height percentage based on max value
          const heightPercentage = (item.engagement / maxEngagement) * 100;
          
          return (
            <div key={item.id} className="flex flex-col items-center group">
              <div className="relative w-10 flex justify-center mb-1">
                <motion.div
                  custom={heightPercentage}
                  variants={barVariants}
                  className="w-6 rounded-t-md bg-gradient-to-b from-indigo-400 to-indigo-600 group-hover:from-purple-400 group-hover:to-purple-600 transition-colors duration-300"
                />
                <div className="absolute bottom-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-800 text-white text-xs rounded py-1 px-2 -translate-y-1">
                  {item.engagement}%
                </div>
              </div>
              <p className="text-xs text-gray-500">{item.month}</p>
            </div>
          );
        })}
      </div>
      
      <div className="flex justify-between items-center mt-4 border-t border-gray-100 pt-3">
        <div>
          <p className="text-xs text-gray-500">Engagement moyen</p>
          <p className="font-semibold text-sm">{Math.round(data.reduce((acc, curr) => acc + curr.engagement, 0) / data.length)}%</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-indigo-100 text-indigo-600 text-xs font-medium py-1 px-3 rounded-full"
        >
          Voir plus
        </motion.button>
      </div>
    </motion.div>
  );
};

export default EngagementStats;
