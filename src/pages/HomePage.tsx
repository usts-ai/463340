import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StoryBar from '../components/StoryBar';
import FeedVideo from '../components/FeedVideo';
import SuggestedUsers from '../components/SuggestedUsers';
import Trending from '../components/Trending';
import EngagementStats from '../components/EngagementStats';
import MessageList from '../components/MessageList';
import { stories, posts, suggestedUsers, trends, statsData, messages } from '../data/mockData';
import { FiBell, FiMessageCircle, FiPlusCircle, FiCompass, FiHome } from 'react-icons/fi';

const HomePage: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.3,
      },
    },
  };

  const heroVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const gradientText = "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      
      {/* Hero Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="pt-16 md:pt-24 px-4 md:px-6 max-w-7xl mx-auto"
      >
        <motion.div 
          variants={heroVariants}
          className="py-8 md:py-12 text-center"
        >
          <motion.h1 
            className={`text-3xl md:text-5xl font-bold ${gradientText} mb-4`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            Aureo
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Redéfinissons la connectivité sociale à travers un design minimaliste et une expérience utilisateur enrichissante
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium py-2.5 px-6 rounded-full shadow-lg hover:shadow-indigo-500/30 transition-shadow"
            >
              Créer un compte
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-indigo-600 font-medium py-2.5 px-6 rounded-full shadow-md border border-indigo-100"
            >
              En savoir plus
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Main Content with Stories and Feed */}
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Mobile Bottom Nav */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 flex justify-around z-40 lg:hidden">
            {[
              { Icon: FiHome, label: "Accueil" },
              { Icon: FiCompass, label: "Explorer" },
              { Icon: FiPlusCircle, label: "Créer" },
              { Icon: FiBell, label: "Notifs" },
              { Icon: FiMessageCircle, label: "Messages" },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex flex-col items-center cursor-pointer"
              >
                <item.Icon size={22} className="text-gray-700" />
                <span className="text-xs text-gray-600">{item.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-7 xl:col-span-8 mb-20 lg:mb-0">
            {/* Stories */}
            <div className="bg-white rounded-xl shadow-lg mb-6 pt-2 pb-1">
              <StoryBar stories={stories} />
            </div>

            {/* Feed */}
            <motion.div
              ref={ref}
              variants={containerVariants}
              initial="hidden"
              animate={controls}
              className="space-y-6 mb-6"
            >
              {posts.map((post) => (
                <motion.div key={post.id} variants={itemVariants}>
                  <FeedVideo post={post} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-4 space-y-6">
            <SuggestedUsers users={suggestedUsers} />
            <Trending trends={trends} />
            <EngagementStats data={statsData} />
            <MessageList messages={messages} />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="py-16 bg-gradient-to-br from-indigo-50 to-purple-50"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className={`text-2xl md:text-3xl font-bold mb-4 ${gradientText}`}>Fonctionnalités principales</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Découvrez une expérience sociale innovante grâce à nos fonctionnalités uniques
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Fil d'actualité vidéo",
                description: "Un parcours immersif avec des vidéos adaptées à vos préférences et centres d'intérêt.",
                icon: "https://images.pexels.com/photos/3059398/pexels-photo-3059398.jpeg?auto=compress&cs=tinysrgb&w=600",
              },
              {
                title: "Messagerie privée",
                description: "Un système de communication sécurisé entre utilisateurs pour faciliter les interactions directes.",
                icon: "https://images.pexels.com/photos/5053740/pexels-photo-5053740.jpeg?auto=compress&cs=tinysrgb&w=600",
              },
              {
                title: "Stories éphémères",
                description: "Partagez des moments de votre vie de façon temporaire et engageante avec votre communauté.",
                icon: "https://images.pexels.com/photos/7955168/pexels-photo-7955168.jpeg?auto=compress&cs=tinysrgb&w=600",
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={feature.icon} 
                    alt={feature.title} 
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="py-16 bg-gradient-to-r from-indigo-900 to-purple-900 text-white"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-4xl font-bold mb-4"
            >
              Rejoignez la communauté Aureo dès aujourd'hui
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg mb-8 text-indigo-100"
            >
              Créez, partagez et découvrez du contenu inspirant dans une expérience sociale réinventée
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(79, 70, 229, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-indigo-900 font-medium py-3 px-8 rounded-full shadow-xl"
              >
                S'inscrire gratuitement
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent text-white border border-white font-medium py-3 px-8 rounded-full"
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
