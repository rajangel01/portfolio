import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const Skills = () => {
  const teamMembers = [{
    name: 'Blockchain',
    role: 'Certificacion',
    bio: 'I have obtained this certificate after completing the NPTEL course.',
    image: 'https://www.openaccessgovernment.org/wp-content/uploads/2018/05/dreamstime_s_112455461.jpg'
  }, {
    name: 'AI/ML',
    role: 'Course Subject',
    bio: 'I had Studied all this in my MCA syllabus',
    image: 'https://empowersofttech.com/wp-content/uploads/2025/01/aiml-post-image-3.jpg'
  }, {
    name: 'DBMS',
    role: 'Core Subject',
    bio: 'Proficient in MongoDB but currently have studied SQL also.',
    image: 'https://miro.medium.com/1*szBsfY6lp8A0jb1zOvJ0mw.jpeg'
  }, {
    name: 'MERN Stack',
    role: 'Projects',
    bio: 'I did my bachelors project in MERN stack.',
    image: 'https://miro.medium.com/v2/resize:fit:1400/1*Hm-G7dLwMZtLOPWbL6nkww.jpeg'
    }, {
      name: 'DSA || Problem Solving',
      role: 'Data Structure & Algorithm',
      bio: 'Solving Problems on Leetcode.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBwZkamrQmV9wCRlqP5S6KU68maujn-y3W6g&s'
    }, {
      name: 'Java',
      role: 'Programming Language',
      bio: 'Completed the course and earned the certificate from Apna College.',
      image: 'https://s3-alpha.figma.com/hub/file/2168893076433463439/c4dcef19-0ae5-4291-bb16-0221a5f7faf5-cover.png'
    }, {
    name: 'React JS',
    role: 'Frontend Technology',
    bio: 'I builds lots of projects using this technology like my Portfolio.',
    image: 'https://www.patterns.dev/img/reactjs/react-logo@3x.svg'
    }, {
      name: 'C Programming',
      role: 'Programming Language',
      bio: 'A five star coder on HackerRank.',
      image: 'https://www.shutterstock.com/image-illustration/c-abstract-concept-blue-text-260nw-679071949.jpg'
    }, {
    name: 'Mongo DB',
    role: 'NoSQL Database',
    bio: 'I learned this while making my BCA project. And I used mongodb atlas to store the data.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRASBParCnQhsRkKZ8opkkRjtk9XJ-MHdy0jA&s'
  }, {
    name: 'Bootstrap',
    role: 'Framework',
    bio: 'I have used Bootstrap CSS framework in my LMS project.',
    image: 'https://getbootstrap.com/docs/5.0/assets/brand/bootstrap-logo.svg'
  }, {
    name: 'CSS',
    role: 'Style Sheet',
    bio: 'Designing the Web Pages.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZAc4BswrDj_q0JcxkRYJ09NDHtv5GEfzOzQ&s'
  }, {
    name: 'HTML',
    role: 'Markup Language',
    bio: 'Foundation of Websites',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj5K08rKxUEHZsgxTHElnQc6bFEmuVzD6FUg&s'
  }];

  return (
    <>
      

      <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }} 
            className="mb-12"
          >
            <h1 className="text-5xl font-light tracking-tight text-gray-900 mb-4">Skills & Technologies</h1>
            <p className="text-lg text-gray-600">
              
All the points written above are my current skills and similarly the skills below are old ones, I learned them long ago.
            </p>
          </motion.div>


          <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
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
      </div>
    </>
  );
};

export default Skills;
