import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
const About = () => {
  const teamMembers = [{
    name: 'Mahtab Alam',
    role: 'My College Senior(BCA)',
    bio: 'One of my seniors who showed me the right path at the right time. Not only that, he always treats me like his younger brother. He provides study resources and even invites me to parties, functions, and festivals.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS7ALg6UyZgww-BoIpXj3qqQNoGLM0-Skhsg&s'
  }, {
    name: 'Deepak Pandey',
    role: 'My Close Friend',
    bio: 'A close friend who supports my academic growth through guidance, and has consistently helped me stay focused and motivated in my studies.',
    image: 'https://res.cloudinary.com/drpeeigze/image/upload/v1777705980/IMG_20240419_153415_iwpd6v.jpg'
  }, {
    name: 'BHU Classmates',
    role: 'Tour Friends',
    bio: 'My classmates taught me how to pass exams by studying the night before.',
    image: 'https://res.cloudinary.com/drpeeigze/image/upload/v1777705024/BHUClassroomImage_y8agyr.png'
  }];
  return <>
          <Helmet>
            <title>About Me</title>
            <meta name="description" content="" />
          </Helmet>
    {/* https://drive.google.com/file/d/1iKDsa3JIOALnslxZD4nLcij4oolLYXR9/view?usp=drive_link */}
    {/*  */}
          <div className="bg-white">
            <header className="bg-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }} className="text-5xl font-light tracking-tight text-gray-900 mb-4">My story</motion.h1>
                <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.2
          }} className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Hello, I am Raj Kumar. I started my Tech Journey after 12th. I taken Admission in BCA in a tier-3 college.
            The first time every subject was new for me. I faced a lot of difficulties, but I didn't give up.
            After few month I realise I know everything better than all the bachmates. Not only this I become a topper 
                  of BCA 2nd semester.
                </motion.p>
              </div>
            </header>
    
            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 items-center">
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
{/* https://horizons-cdn.hostinger.com/26676123-64da-4908-97dd-37f60454791e/img_20250706_164731-6EYTv.jpg */}
                    <img className="rounded-2xl w-full h-full object-cover aspect-[4/3]" alt="Brightly lit modern interior with vintage wooden furniture" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgBpU_lY_gj8pkiGB-3b-k1x9MMpfw55yqMQ&s" />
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
              duration: 0.8,
              delay: 0.2
            }}>
                    <h2 className="text-4xl font-light text-gray-900">The Best Person in my Life</h2>
                    <p className="mt-4 text-lg text-gray-600">
                      My brother advised me to pursue BCA. Not only that, I cleared the MCA entrance exam on my own, but the toughest part was getting into Pondicherry University. My brother who took the risk of taking me to Pondicherry. He was brought me here to get admission in BHU.
                    </p>
                    <p className="mt-4 text-lg text-gray-600">
                      Mom and dad might have the best position in people's lives, but in my life their position comes only after my brother. That's why I have saved my brother's contact number as One in my phone
                    </p>
                    <p className="mt-4 text-lg text-gray-600">Just like there are no pics with anyone's best person, I also don't have any pics with my brother.</p>
                  </motion.div>
                </div>
              </div>
            </section>
    
            <section className="bg-gray-50 py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <h2 className="text-4xl font-light text-gray-900">Meet my top bachmates</h2>
            <p className="mt-4 text-lg text-gray-600">The passionate individuals behind my success.</p>
                </div>
                <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
                  {teamMembers.map((member, index) => <motion.div key={member.name} initial={{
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
            }} className="text-center">
                      <img className="mx-auto h-40 w-40 rounded-full object-cover" src={member.image} alt={`Portrait of ${member.name}`} />
                      <h3 className="mt-6 text-xl font-medium text-gray-900">{member.name}</h3>
                      <p className="text-gray-600">{member.role}</p>
                      <p className="mt-2 text-gray-500 max-w-xs mx-auto">{member.bio}</p>
                    </motion.div>)}
                </div>
              </div>
            </section>
    
            <section className="py-20">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-light text-gray-900">Join my Telegram group</h2>
                <p className="mt-4 text-lg text-gray-600">
                  I teach technical skills like programming to some students for free in my free time. If you are a Student You also can join my Telegram Group.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                  <a href="https://t.me/c_programming_language1">
                    <Button className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8 py-3">
                      Join Group
                    </Button>
                  </a>
                  <Link to="/contact">
                    <Button variant="outline" className="rounded-full px-8 py-3">
                      Contact
                    </Button>
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </>;
};
export default About;