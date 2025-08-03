import React from 'react';
import { Calendar, MapPin, Video, Users, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'CEO',
      company: "Flash Cut Media",
      period: '2024 - Present',
      location: 'Remote',
      description: 'Leading multimedia production  for major events. Responsible for video editing, content creation, and managing technical aspects of live broadcasts.',
      highlights: [
        'Edited promotional content reaching 50K+ viewers',
        'Coordinated multimedia production workflows'
      ],
      icon: <Video className="w-6 h-6 text-blue-600" />
    },
    {
      title: 'Event Organizer & Coordinator',
      company: 'School Events & Productions',
      period: '2022 - 2024',
      location: 'Local',
      description: 'Organized and managed various school events, cultural programs, and academic competitions. Developed leadership skills while coordinating teams and managing event logistics.',
      highlights: [
        'Successfully organized 15+ school events',
        'Managed teams of 20+ volunteers',
        'Coordinated with vendors and stakeholders'
      ],
      icon: <Users className="w-6 h-6 text-teal-500" />
    },
    
  ];

  return (
    <section id="experience" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16" data-aos="fade-up">
          <h2 className="text-4xl font-light text-gray-900 mb-12">Experience</h2>
          <p className="text-lg text-gray-600 font-light max-w-2xl">
            My journey in media production and event leadership
          </p>
        </div>

        <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className="border-b border-gray-200 pb-16 last:border-b-0"
                data-aos="fade-up"
                data-aos-delay={index * 200}
              >
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <div className="text-sm text-gray-500 font-medium">
                      {exp.period}
                    </div>
                    <div className="text-sm text-gray-500 font-light">
                      {exp.location}
                    </div>
                  </div>
                  
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <h3 className="text-xl font-medium text-gray-900 mb-1">{exp.title}</h3>
                      <p className="text-gray-600 font-light">{exp.company}</p>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed font-light">{exp.description}</p>
                    
                    <ul className="space-y-1">
                      {exp.highlights.map((highlight, hlIndex) => (
                        <li key={hlIndex} className="text-sm text-gray-600 font-light">
                          • {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;