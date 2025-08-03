import React from 'react';
import { Code, Video } from 'lucide-react';

const About = () => {
  const strengths = [
    {
      icon: <Code className="w-8 h-8 text-blue-600" />,
      title: 'Technical Development',
      description: 'Building web applications and platforms with modern technologies',
      link: '#projects',
    },
    {
      icon: <Video className="w-8 h-8 text-teal-500" />,
      title: 'Media Production',
      description: 'Video editing, streaming, and multimedia content creation',
      link: 'http://flashcut-media-v1.vercel.app',
    },
  ];

  const handleClick = (link) => {
    if (link.startsWith('#')) {
      const section = document.querySelector(link);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.open(link, '_blank');
    }
  };

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16" data-aos="fade-up">
          <h2 className="text-4xl font-light text-gray-900 mb-12">About</h2>
        </div>

        <div className="space-y-12">
          <div className="space-y-8" data-aos="fade-up">
            <div className="space-y-6">
              <p className="text-xl text-gray-700 leading-relaxed font-light">
                I'm a technologist and creative storyteller who works at the intersection of 
                technology and media. I build digital solutions and create content that makes an impact.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                From developing financial platforms to organizing major events, I focus on creating 
                solutions that solve real problems. I believe great technology should be paired with 
                compelling storytelling.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8" data-aos="fade-up" data-aos-delay="200">
            {strengths.map((strength, index) => (
              <div
                key={index}
                onClick={() => handleClick(strength.link)}
                className="p-6 bg-white hover:shadow-md hover:scale-[1.02] transition-all duration-300 cursor-pointer rounded-xl"
              >
                <div className="space-y-3">
                  {strength.icon}
                  <h4 className="font-medium text-gray-900 text-lg">{strength.title}</h4>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">
                    {strength.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
