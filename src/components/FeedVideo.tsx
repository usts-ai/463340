import React, { useState } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiHeart, FiMessageCircle, FiShare2, FiBookmark, FiMoreHorizontal } from 'react-icons/fi';
import { Post } from '../data/mockData';

interface FeedVideoProps {
  post: Post;
}

const FeedVideo: React.FC<FeedVideoProps> = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: false
  });

  React.useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0.4, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const iconVariants = {
    tap: { scale: 1.4 }
  };

  const likeAnimation = {
    initial: { scale: 1 },
    animate: { 
      scale: [1, 1.8, 1],
      transition: { duration: 0.4 }
    }
  };

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleSave = () => {
    setSaved(!saved);
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={controls}
      className="bg-white rounded-xl overflow-hidden shadow-lg mb-6"
    >
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img 
              src={post.user.avatar} 
              alt={post.user.name}
              className="w-10 h-10 rounded-full border-2 border-indigo-400" 
            />
          </motion.div>
          <div>
            <h3 className="font-semibold">{post.user.name}</h3>
            <p className="text-xs text-gray-500">{post.user.username}</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="text-gray-600"
        >
          <FiMoreHorizontal size={20} />
        </motion.button>
      </div>

      <div className="relative aspect-[4/5] bg-black">
        <img
          src={post.videoUrl}
          alt="Post content"
          className="w-full h-full object-cover"
        />
        <AnimatePresence>
          {inView && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center"
            >
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent h-1/4 p-4">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-white text-sm font-medium"
                >
                  {post.description}
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4">
        <div className="flex justify-between mb-4">
          <div className="flex space-x-4">
            <motion.button
              variants={iconVariants}
              whileTap="tap"
              onClick={handleLike}
              className={`${liked ? 'text-red-500' : 'text-gray-700'}`}
            >
              <motion.div
                animate={liked ? 'animate' : 'initial'}
                variants={likeAnimation}
              >
                <FiHeart fill={liked ? "currentColor" : "none"} size={22} />
              </motion.div>
            </motion.button>
            <motion.button
              variants={iconVariants}
              whileTap="tap"
              className="text-gray-700"
            >
              <FiMessageCircle size={22} />
            </motion.button>
            <motion.button
              variants={iconVariants}
              whileTap="tap"
              className="text-gray-700"
            >
              <FiShare2 size={22} />
            </motion.button>
          </div>
          <motion.button
            variants={iconVariants}
            whileTap="tap"
            onClick={handleSave}
            className={`${saved ? 'text-indigo-600' : 'text-gray-700'}`}
          >
            <FiBookmark fill={saved ? "currentColor" : "none"} size={22} />
          </motion.button>
        </div>
        <p className="font-semibold text-sm">{liked ? post.likes + 1 : post.likes} j'aime</p>
        <div className="mt-1">
          <span className="font-semibold text-sm">{post.user.name}</span>
          <span className="text-sm ml-2">{post.description}</span>
        </div>
        <button className="text-gray-500 text-sm mt-1">Voir les {post.comments} commentaires</button>
        <p className="text-xs text-gray-400 mt-2">{post.timestamp}</p>
      </div>
    </motion.div>
  );
};

export default FeedVideo;
