import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Skills from './Skills';
import projects from '@/js/projects';

const Home = () => {
  const openPDF = () => {
    window.open("https://drive.google.com/file/d/1YYKGurdyLeK_wfQ_7scAWJIJEBIYv9Gl/view?usp=sharing", "_blank");
  };

  // Get first 4 projects for featured section
  const featuredProjects = projects?.slice(0, 4) || [];

  return (
    <>
      <Helmet>
        <title>Raj Kumar's Portfolio</title>
        <meta name="description" content="Discover curated midcentury modern, vintage, and retro home decor from Berlin. Shop unique furniture, lighting, and decorative pieces." />
      </Helmet>

      <div className="bg-white">
        <section className="relative min-h-[85vh] flex items-center pt-16 lg:pt-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.8
              }}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-900 mb-6">RAJ KUMAR</h1>
                <motion.p initial={{
                  opacity: 0,
                  y: 20
                }} animate={{
                  opacity: 1,
                  y: 0
                }} transition={{
                  delay: 0.2,
                  duration: 0.8
                }} className="text-lg text-gray-600 mb-8 max-w-lg">
                  I am currently pursuing a Master of Computer Applications (MCA) from Banaras Hindu University (BHU). 
                  I have a strong interest in Artificial Intelligence and Machine Learning, and I have also earned certifications in Blockchain technology. 
                  <br /><br /> 
                  I am a proficient MERN stack developer with hands-on experience in building multiple projects.
                  Additionally, I have launched a free test series platform aimed at helping computer science students enhance their knowledge and prepare for exams.
                  <br /><br /> I am passionate about continuously learning new technologies and applying them to build impactful solutions.
                </motion.p>
                
                <Button className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8 py-6 text-base" onClick={openPDF}>
                  See My Resume
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                
              </motion.div>

              <motion.div initial={{
                opacity: 0,
                scale: 0.95
              }} animate={{
                opacity: 1,
                scale: 1
              }} transition={{
                duration: 0.8,
                delay: 0.2
              }} className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <img className="w-full h-64 object-cover rounded-2xl" alt="My Image1" src="https://horizons-cdn.hostinger.com/26676123-64da-4908-97dd-37f60454791e/img20251216092705-cUFIB.jpg" />
                    <img className="w-full h-48 object-cover rounded-2xl" alt="My Image 2" src="https://horizons-cdn.hostinger.com/26676123-64da-4908-97dd-37f60454791e/1710072909650-Tn8AJ.jpg" />
                  </div>
                  <div className="space-y-4 pt-8">
                    <img className="w-full h-48 object-cover rounded-2xl" alt="My Image3" src="https://horizons-cdn.hostinger.com/26676123-64da-4908-97dd-37f60454791e/img-20250925-wa0017-CWRwq.jpg" />
                    <img className="w-full h-64 object-cover rounded-2xl" alt="My Image4" src="https://horizons-cdn.hostinger.com/26676123-64da-4908-97dd-37f60454791e/1752546162404-Xw5ey.jpg" />
                  </div>
                </div>
              </motion.div>
              
            </div>
<Skills/>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }} className="text-center mb-12">
              <h2 className="text-4xl font-light tracking-tight text-gray-900 mb-4">Personal Projects</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Whatever I've mentioned here, all are created by myself. I mean I don't have copied the code or don't have created by watching any youtube video.
              </p>
            </motion.div>

<div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
                {featuredProjects.map((project, index) => {
                  return <motion.div key={project.id} initial={{
                    opacity: 0,
                    y: 20
                  }} whileInView={{
                    opacity: 1,
                    y: 0
                  }} viewport={{
                    once: true
                  }} transition={{
                    duration: 0.6,
                    delay: index * 0.1
                  }} className="group">
                    <Link to="/projects">
                      <div className="relative overflow-hidden rounded-2xl mb-4 bg-gray-100 aspect-square">
                        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={project.title} src={project.image || "https://horizons-cdn.hostinger.com/26676123-64da-4908-97dd-37f60454791e/1752546162404-5XIUj.jpg"} />
                      </div>
                      <div className="space-y-1 text-center">
                        <h3 className="text-lg font-medium text-gray-900 truncate">
                          {project.title}
                        </h3>
                        <p>
                          {project.descryption}
                        </p>
                      </div>
                    </Link>
                  </motion.div>;
                })}
              </div>
              
            <div className="text-center mt-12">
              <Link to="/projects">
                <Button className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8 py-6">
                  View All Projects
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{
                opacity: 0,
                x: -20
              }} whileInView={{
                opacity: 1,
                x: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.8
              }}>
                <img className="w-full h-[500px] object-cover rounded-2xl" alt="Stylish room with an orange armchair and a floor lamp" src="https://horizons-cdn.hostinger.com/26676123-64da-4908-97dd-37f60454791e/1752546162404-5XIUj.jpg" />
              </motion.div>

              <motion.div initial={{
                opacity: 0,
                x: 20
              }} whileInView={{
                opacity: 1,
                x: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.8
              }}>
                <h2 className="text-4xl font-light tracking-tight text-gray-900 mb-6">About me and my Goal</h2>
                <p className="text-lg text-gray-600 mb-6">
                  My goal is to build a strong career in the field of Artificial Intelligence and Data Engineering by combining my development skills with advanced AI/ML knowledge. I aim to develop intelligent, scalable applications that solve real-world problems, particularly in areas like education technology and smart systems.
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  In the short term, I plan to strengthen my expertise in data engineering, machine learning, and system design while building impactful projects such as AI-powered platforms. In the long term, I aspire to work on innovative technologies and contribute to building AI-driven solutions that create meaningful impact.
                </p>
                <Link to="/about">
                  <Button className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8 py-6">
                    See More Detail About Me 
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
