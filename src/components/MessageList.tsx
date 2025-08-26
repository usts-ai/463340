import React from 'react';
import { motion } from 'framer-motion';
import { Message } from '../data/mockData';

interface MessageListProps {
  messages: Message[];
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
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
      <h3 className="font-semibold mb-4 text-gray-800">Messages</h3>
      
      {messages.map((message) => (
        <motion.div 
          key={message.id} 
          variants={itemVariants}
          whileHover={{ x: 3 }}
          className="flex items-center justify-between py-3 cursor-pointer border-b border-gray-100 last:border-0"
        >
          <div className="flex items-center space-x-3">
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img 
                  src={message.user.avatar} 
                  alt={message.user.name}
                  className="w-10 h-10 rounded-full" 
                />
              </motion.div>
              {!message.isRead && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div>
              <p className="font-medium text-sm">{message.user.name}</p>
              <p className={`text-xs ${message.isRead ? 'text-gray-500' : 'text-gray-800 font-medium'}`}>
                {message.content.length > 30 ? `${message.content.substring(0, 30)}...` : message.content}
              </p>
            </div>
          </div>
          <span className="text-xs text-gray-400">{message.timestamp}</span>
        </motion.div>
      ))}
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="text-xs text-gray-500 font-medium w-full text-center pt-3"
      >
        Voir tous les messages
      </motion.button>
    </motion.div>
  );
};

export default MessageList;
