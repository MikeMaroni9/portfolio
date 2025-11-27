import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';
import myPhoto from '../../assets/face.jpg'; // local image

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="w-full py-20 md:py-32 text-center flex flex-col justify-center items-center bg-black/80"
    >
      {/* Portrait with glow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative mb-8"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-black via-red-700 to-red-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
        <img
          className="w-40 h-40 md:w-80 md:h-80 rounded-full object-cover mx-auto border-4 border-red-700 shadow-2xl relative z-10"
          alt="Portrait of the developer"
          src={myPhoto}
        />
      </motion.div>

      {/* Heading */}
      <motion.h1
        className="text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-red-600 to-pink-500"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Hi, I'm Kaspars Vaitka
      </motion.h1>

      {/* Subheading */}
      <motion.p
        className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-red-500 to-pink-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        React-focused developer creating clean, interactive, and high-performance front-end experiences.
      </motion.p>

      {/* Call-to-Action */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Button
          size="lg"
          className="bg-gradient-to-r from-red-700 via-red-600 to-pink-500 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105"
          onClick={scrollToContact}
        >
          Get in Touch <Mail className="ml-2 w-5 h-5" />
        </Button>
      </motion.div>
    </section>
  );
};

export default HeroSection;