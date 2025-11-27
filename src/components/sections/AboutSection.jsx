import React from 'react';
import { motion } from 'framer-motion';
import myPhoto from '../../assets/face.jpg';
import myPhoto2 from '../../assets/myPhone.jpg'; // local image

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-black/80">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-pink-500 to-red-600"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          About Me
        </motion.h2>

        {/* Content */}
        <div className="max-w-3xl mx-auto text-center md:text-left">
          <motion.div
            className="flex flex-col md:flex-row items-center md:items-start gap-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Portrait */}
            <img
              className="w-48 h-48 md:w-60 md:h-60 rounded-full object-cover shadow-2xl border-4 border-red-600 flex-shrink-0"
              alt="Portrait of the developer"
              src={myPhoto2}
            />

            {/* Text */}
            <div className="text-lg leading-relaxed flex flex-col gap-4">
              <p className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-pink-500 to-red-600">
                I am a motivated and detail-oriented Full Stack Developer with a diploma in Full Stack Software Development (Advanced Front End) from Code Institute. I have hands-on experience with HTML, CSS, JavaScript, Python, React, Bootstrap, jQuery, Django, and databases.
              </p>
              <p className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-pink-500 to-red-600">
                I am proficient with APIs, Git, GitHub, and Agile practices. I focus on user experience, design thinking, and creating responsive, efficient, and visually appealing web applications.
              </p>
              <p className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-pink-500 to-red-600">
                I am passionate about problem-solving, continuous learning, and collaborating in dynamic environments to create high-quality digital solutions.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;