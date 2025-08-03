import React, { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const roles = ['Full Stack Developer', 'Video Editor', 'Videographer'];
    let currentRole = 0;
    let currentChar = 0;
    let isDeleting = false;

    const typeEffect = () => {
      if (!typedRef.current) return;

      const currentText = roles[currentRole];
      
      if (isDeleting) {
        typedRef.current.textContent = currentText.substring(0, currentChar - 1);
        currentChar--;
      } else {
        typedRef.current.textContent = currentText.substring(0, currentChar + 1);
        currentChar++;
      }

      let typeSpeed = isDeleting ? 100 : 150;

      if (!isDeleting && currentChar === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && currentChar === 0) {
        isDeleting = false;
        currentRole = (currentRole + 1) % roles.length;
        typeSpeed = 500;
      }

      setTimeout(typeEffect, typeSpeed);
    };

    typeEffect();
  }, []);

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-white relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="space-y-8">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-light text-gray-900 leading-tight tracking-tight">
              Harish Chawan A
            </h1>
            <div className="text-xl md:text-2xl text-gray-500 h-8 flex items-center justify-center font-light">
              <span 
                ref={typedRef}
                className="text-gray-700 border-r-2 border-gray-400 pr-1"
              ></span>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
              I create digital experiences and tell stories through technology and media
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <button
              onClick={scrollToProjects}
              className="px-8 py-3 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors duration-200"
            >
              View Work
            </button>
            <button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 border border-gray-300 text-gray-700 text-sm font-medium hover:border-gray-900 hover:text-gray-900 transition-colors duration-200"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;