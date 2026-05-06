import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ProjectDetails from '@/components/ProjectDetails';

const Projects = () => {
  return (
    <>
      <Helmet>
        <title>Projects - Raj Kumar Portfolio</title>
        <meta name="description" content="View all personal projects and works by Raj Kumar." />
      </Helmet>
      <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }} 
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-light tracking-tight text-gray-900 mb-4">All Projects</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore my complete collection of personal projects and works.
            </p>
          </motion.div>
<ProjectDetails />
        </div>
      </div>
    </>
  );
};

export default Projects;

