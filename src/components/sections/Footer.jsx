import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-10 bg-black border-t border-red-700">
      <div className="container mx-auto px-6 text-center text-red-300">
        <div className="flex justify-center space-x-6 mb-4">
          <motion.a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#ff0000' }}
            className="text-red-300 hover:text-red-500 transition-colors"
          >
            <Github size={28} />
          </motion.a>
          <motion.a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#ff0000' }}
            className="text-red-300 hover:text-red-500 transition-colors"
          >
            <Linkedin size={28} />
          </motion.a>
          <motion.a
            href="mailto:youremail@example.com"
            whileHover={{ scale: 1.2, color: '#ff0000' }}
            className="text-red-300 hover:text-red-500 transition-colors"
          >
            <Mail size={28} />
          </motion.a>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} Kaspars Vaitka. All rights reserved.</p>
        <p className="text-xs mt-1">Built with React</p>
      </div>
    </footer>
  );
};

export default Footer;