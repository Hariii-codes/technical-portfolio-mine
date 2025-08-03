import React, { useState } from 'react';
import { Mail, Github, Linkedin, Instagram, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const socialLinks = [
    
    {
      name: 'GitHub',
      icon: <Github className="w-6 h-6" />,
      href: 'https://github.com/Hariii-codes',
      color: 'hover:text-gray-900',
      bgColor: 'hover:bg-gray-50'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-6 h-6" />,
      href: 'https://www.linkedin.com/in/harish-chawan-a-3518382a1/',
      color: 'hover:text-blue-600',
      bgColor: 'hover:bg-blue-50'
    },
    {
      name: 'Instagram',
      icon: <Instagram className="w-6 h-6" />,
      href: 'https://www.instagram.com/_hariii._/',
      color: 'hover:text-pink-500',
      bgColor: 'hover:bg-pink-50'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16" data-aos="fade-up">
          <h2 className="text-4xl font-light text-gray-900 mb-12">Contact</h2>
          <p className="text-lg text-gray-600 font-light max-w-2xl">
            Let's work together on your next project or just say hello.
          </p>
        </div>

        <div className="space-y-12">
          <div className="space-y-6" data-aos="fade-up">
            <p className="text-gray-600 font-light">
              <a href="mailto:harish.chawan@email.com" className="hover:text-gray-900 transition-colors">
                harishchawan11@gmail.com
              </a>
            </p>
          </div>

          <div className="space-y-4" data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-lg font-medium text-gray-900 mb-6">Connect</h3>
            <div className="space-y-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-gray-600 hover:text-gray-900 transition-colors font-light"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;