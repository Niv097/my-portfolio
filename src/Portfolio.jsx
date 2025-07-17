// import React, { useState, useEffect } from 'react';
// import { ChevronDown, Github, Linkedin, Mail, ExternalLink, Menu, X, Code, Palette, Zap } from 'lucide-react';

// const Portfolio = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       setMousePosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   const skills = [
//     { name: 'React.js', level: 95, color: 'from-blue-500 to-cyan-500' },
//     { name: 'JavaScript', level: 90, color: 'from-yellow-500 to-orange-500' },
//     { name: 'TypeScript', level: 85, color: 'from-blue-600 to-blue-800' },
//     { name: 'Node.js', level: 80, color: 'from-green-500 to-emerald-500' },
//     { name: 'CSS/SCSS', level: 92, color: 'from-pink-500 to-rose-500' },
//     { name: 'Python', level: 75, color: 'from-indigo-500 to-purple-500' }
//   ];

//   const projects = [
//     {
//       title: 'E-Commerce Platform',
//       description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB',
//       image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop',
//       tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
//       github: '#',
//       demo: '#'
//     },
//     {
//       title: 'Task Management App',
//       description: 'Collaborative task management with real-time updates',
//       image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
//       tech: ['React', 'Firebase', 'Material-UI', 'WebSocket'],
//       github: '#',
//       demo: '#'
//     },
//     {
//       title: 'Data Visualization Dashboard',
//       description: 'Interactive dashboard for analytics and reporting',
//       image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
//       tech: ['React', 'D3.js', 'REST API', 'Chart.js'],
//       github: '#',
//       demo: '#'
//     }
//   ];

//   const scrollToSection = (sectionId) => {
//     document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
//     setActiveSection(sectionId);
//     setIsMenuOpen(false);
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
//       {/* Animated background */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div 
//           className="absolute w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"
//           style={{
//             transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
//           }}
//         />
//         <div 
//           className="absolute top-1/2 right-0 w-80 h-80 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"
//           style={{
//             transform: `translate(${mousePosition.x * -0.01}px, ${mousePosition.y * -0.01}px)`
//           }}
//         />
//       </div>

//       {/* Navigation */}
//       <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-lg z-50 border-b border-gray-800">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center py-4">
//             <div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//               Portfolio
//             </div>
            
//             {/* Desktop Menu */}
//             <div className="hidden md:flex space-x-8">
//               {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
//                 <button
//                   key={section}
//                   onClick={() => scrollToSection(section)}
//                   className={`capitalize transition-all duration-300 hover:text-purple-500 ${
//                     activeSection === section ? 'text-purple-500' : ''
//                   }`}
//                 >
//                   {section}
//                 </button>
//               ))}
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               className="md:hidden"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//             >
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden bg-gray-800/95 backdrop-blur-lg">
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
//                 <button
//                   key={section}
//                   onClick={() => scrollToSection(section)}
//                   className="block px-3 py-2 text-base font-medium capitalize hover:text-purple-500 transition-colors"
//                 >
//                   {section}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Hero Section */}
//       <section id="home" className="min-h-screen flex items-center justify-center relative">
//         <div className="text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="mb-8 animate-fade-in">
//             <h1 className="text-5xl md:text-7xl font-bold mb-6">
//               <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
//                 John Doe
//               </span>
//             </h1>
//             <p className="text-xl md:text-2xl text-gray-300 mb-8">
//               Full-Stack Developer & UI/UX Designer
//             </p>
//             <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
//               Crafting beautiful, functional, and user-centered digital experiences 
//               with modern technologies and creative problem-solving.
//             </p>
//           </div>
          
//           <div className="flex justify-center space-x-6 mb-12">
//             <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-purple-600 transition-all duration-300 hover:scale-110">
//               <Github size={24} />
//             </a>
//             <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110">
//               <Linkedin size={24} />
//             </a>
//             <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-green-600 transition-all duration-300 hover:scale-110">
//               <Mail size={24} />
//             </a>
//           </div>

//           <button
//             onClick={() => scrollToSection('about')}
//             className="animate-bounce inline-flex items-center justify-center w-12 h-12 rounded-full border-2 border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white transition-all duration-300"
//           >
//             <ChevronDown size={24} />
//           </button>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="py-20 bg-gray-800/50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//               About Me
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
//           </div>
          
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div className="space-y-6">
//               <p className="text-lg text-gray-300 leading-relaxed">
//                 I'm a passionate full-stack developer with 5+ years of experience building 
//                 scalable web applications. I love turning complex problems into simple, 
//                 beautiful, and intuitive solutions.
//               </p>
//               <p className="text-lg text-gray-300 leading-relaxed">
//                 When I'm not coding, you can find me exploring new technologies, 
//                 contributing to open-source projects, or sharing knowledge with the 
//                 developer community.
//               </p>
              
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
//                 <div className="text-center p-6 bg-gray-800 rounded-lg hover:bg-gray-700 transition-all duration-300">
//                   <Code className="w-8 h-8 text-purple-500 mx-auto mb-3" />
//                   <h3 className="font-semibold mb-2">Development</h3>
//                   <p className="text-sm text-gray-400">Full-stack solutions</p>
//                 </div>
//                 <div className="text-center p-6 bg-gray-800 rounded-lg hover:bg-gray-700 transition-all duration-300">
//                   <Palette className="w-8 h-8 text-pink-500 mx-auto mb-3" />
//                   <h3 className="font-semibold mb-2">Design</h3>
//                   <p className="text-sm text-gray-400">UI/UX focused</p>
//                 </div>
//                 <div className="text-center p-6 bg-gray-800 rounded-lg hover:bg-gray-700 transition-all duration-300">
//                   <Zap className="w-8 h-8 text-blue-500 mx-auto mb-3" />
//                   <h3 className="font-semibold mb-2">Performance</h3>
//                   <p className="text-sm text-gray-400">Optimized solutions</p>
//                 </div>
//               </div>
//             </div>
            
//             <div className="relative">
//               <div className="w-80 h-80 mx-auto relative">
//                 <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-lg opacity-75"></div>
//                 <img 
//                   src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face" 
//                   alt="Profile" 
//                   className="relative z-10 w-full h-full object-cover rounded-full border-4 border-gray-800"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//               Skills
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
//           </div>
          
//           <div className="grid md:grid-cols-2 gap-8">
//             {skills.map((skill, index) => (
//               <div key={skill.name} className="group">
//                 <div className="flex justify-between items-center mb-3">
//                   <span className="text-lg font-semibold">{skill.name}</span>
//                   <span className="text-sm text-gray-400">{skill.level}%</span>
//                 </div>
//                 <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
//                   <div 
//                     className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:scale-105`}
//                     style={{ width: `${skill.level}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="py-20 bg-gray-800/50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//               Projects
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
//           </div>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {projects.map((project, index) => (
//               <div key={index} className="group bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
//                 <div className="relative overflow-hidden">
//                   <img 
//                     src={project.image} 
//                     alt={project.title}
//                     className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
//                 </div>
                
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold mb-3 group-hover:text-purple-500 transition-colors">
//                     {project.title}
//                   </h3>
//                   <p className="text-gray-400 mb-4">{project.description}</p>
                  
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {project.tech.map((tech, techIndex) => (
//                       <span 
//                         key={techIndex}
//                         className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>
                  
//                   <div className="flex space-x-4">
//                     <a 
//                       href={project.github}
//                       className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
//                     >
//                       <Github size={18} />
//                       <span>Code</span>
//                     </a>
//                     <a 
//                       href={project.demo}
//                       className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
//                     >
//                       <ExternalLink size={18} />
//                       <span>Demo</span>
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//               Get In Touch
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
//             <p className="text-xl text-gray-300 mt-6 max-w-2xl mx-auto">
//               Ready to start your next project? Let's work together to create something amazing.
//             </p>
//           </div>
          
//           <div className="max-w-2xl mx-auto">
//             <div className="space-y-6">
//               <div className="grid md:grid-cols-2 gap-6">
//                 <div>
//                   <input 
//                     type="text" 
//                     placeholder="Your Name"
//                     className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <input 
//                     type="email" 
//                     placeholder="Your Email"
//                     className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
//                   />
//                 </div>
//               </div>
              
//               <div>
//                 <input 
//                   type="text" 
//                   placeholder="Subject"
//                   className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
//                 />
//               </div>
              
//               <div>
//                 <textarea 
//                   rows="6"
//                   placeholder="Your Message"
//                   className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors resize-none"
//                 ></textarea>
//               </div>
              
//               <div className="text-center">
//                 <button 
//                   onClick={() => alert('Message sent! (Demo only)')}
//                   className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
//                 >
//                   Send Message
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 border-t border-gray-800 py-8">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <p className="text-gray-400">
//               © 2025 John Doe. Crafted with ❤️ and React.js
//             </p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Portfolio;