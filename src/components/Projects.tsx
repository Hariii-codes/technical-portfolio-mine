import React from 'react';
import { ExternalLink, Github, Globe } from 'lucide-react';
import nidhisakhiImg from '../assets/images/nidhisakhi.png';
import wasteworksImg from '../assets/images/wasteworks.png';

const Projects = () => {
  const projects = [
    {
      title: 'Nidhisakhi',
      description: 'A comprehensive loan eligibility and financial awareness platform designed to help users understand their borrowing capacity and make informed financial decisions. Features interactive calculators, educational content, and personalized recommendations.',
      image: nidhisakhiImg,
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js'],
      github: '#',
      live: '#',
      category: 'FinTech'
    },
    {
      title: 'WasteWorks',
      description: 'An innovative sustainability platform that converts e-waste and plastic waste into valuable resources. Includes waste tracking, recycling guidelines, impact visualization, and connects users with local recycling centers for maximum environmental impact.',
      image: wasteworksImg,
      tech: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Machine Learning'],
      github: '#',
      live: 'https://waste-nmithacks25-uuh1.onrender.com/',
      category: 'Sustainability'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16" data-aos="fade-up">
          <h2 className="text-4xl font-light text-gray-900 mb-12">Work</h2>
          <p className="text-lg text-gray-600 font-light max-w-2xl">
            Selected projects showcasing my work in technology and digital solutions
          </p>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="grid md:grid-cols-2 gap-12 items-center"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-80 object-cover"
                />
              </div>

              <div className={`space-y-6 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className="space-y-4">
                  <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">
                    {project.category}
                  </div>
                  <h3 className="text-3xl font-light text-gray-900">{project.title}</h3>
                  <p className="text-gray-600 leading-relaxed font-light">{project.description}</p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="text-sm text-gray-500 font-light"
                      >
                        {tech}{techIndex < project.tech.length - 1 ? ' • ' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-6 pt-4">
                  <a 
                    href={project.github}
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium"
                  >
                    View Code →
                  </a>
                  <a 
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium"
                  >
                    Live Demo →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
