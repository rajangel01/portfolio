import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import projects from '@/js/projects';
import projectDetails from '@/js/projectDetails';


const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects?.find((p) => String(p.id) === String(id));

  if (!project) {
    return (
      <div className="bg-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <Helmet>
            <title>Project Not Found - Raj Kumar Portfolio</title>
          </Helmet>
          <div className="text-center border border-dashed border-gray-200 rounded-2xl p-12">
            <h1 className="text-3xl font-light tracking-tight text-gray-900 mb-4">Project not found</h1>
            <p className="text-gray-600 mb-8">The project you are looking for doesn’t exist.</p>
            <Link to="/projects" className="text-gray-900 underline">
              Back to Projects
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const image = project.image;
  const github = project.github;
  const live = project.live;
  const longDescription = project.descryption || project.detail || '';

  const details = projectDetails?.[project.id] || {};
  const overview = details.overview || longDescription;
  const highlights = details.highlights || [];
  const tech = details.tech || [];
  const future = details.future || '';


  return (
    <>
      <Helmet>
        <title>{project.title} - Raj Kumar Portfolio</title>
        <meta name="description" content={project.descryption || project.detail || project.title} />
      </Helmet>

      <div className="bg-white min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="mb-8">
            <Link to="/projects" className="text-gray-600 hover:text-gray-900 transition-colors">
              ← Back to Projects
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start"
          >
            <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
              <div className="aspect-[4/3] w-full bg-gray-100">
                <img src={image} alt={project.title} className="w-full h-full object-cover" />
              </div>
            </div>

            <div>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight text-gray-900 mb-4">
                {project.title}
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {/* {longDescription} */}
                {overview}
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-gray-900 text-white hover:bg-gray-800 transition-colors"
                  >
                    GitHub
                  </a>
                )}
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-gray-300 text-gray-900 hover:bg-gray-50 transition-colors"
                  >
                    Live Demo
                  </a>
                )}
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5">
                <h2 className="text-lg font-medium text-gray-900 mb-3">What I built</h2>
                <ul className="text-gray-600 space-y-2">
                  {(highlights.length ? highlights : [
                    'Designed the core features and user flow.',
                    'Implemented the frontend + backend.',
                    'Focused on clean UI, real functionality, and maintainable code.',
                  ]).map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>

                <div className="mt-5">
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Tech / Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {(tech.length ? tech : ['MERN Stack', 'React', 'Node.js', 'MongoDB']).map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {future ? (
                  <div className="mt-5">
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Future Improvements</h3>
                    <p className="text-gray-600">{future}</p>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <div className="rounded-3xl border border-gray-100 bg-gray-50 p-6 md:p-8">
              <h2 className="text-2xl font-light tracking-tight text-gray-900 mb-4">Project Summary</h2>
              <p className="text-gray-600 leading-relaxed">
                {project.detail && project.detail !== 'Project Detail'
                  ? project.detail
                  : 'This project showcases my ability to build real-world features end-to-end, from planning the functionality to delivering a working product.'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ProjectDetail;

