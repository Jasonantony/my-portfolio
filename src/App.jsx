import { useState } from 'react';
import { Menu, X, Mail, ExternalLink, Code2, Briefcase, BookOpen, Star, ChevronRight } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react'
const PortfolioUnique = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
        {
      title: "AutoVenuma",
      subtitle: "Smart Auto Booking Platform",
      description: "A Django-based auto booking application that enables users to book nearby autos, calculate fares based on distance, and manage bookings seamlessly.",
      image: "🛺",
      tech: ["Django", "Python", "JavaScript", "Bootstrap", "SQLite"],
      color: "from-yellow-500 to-orange-500",
      link: "",
      date: "2026 - Present",
      status: "Live & Ongoing"
    },
    {
      title: "Jace Groceries",
      subtitle: "Smart Grocery E-Commerce Platform",
      description: "A full-stack grocery shopping platform with product management, shopping cart, order tracking, and vendor management features.",
      image: "🛒",
      tech: ["Django", "Python", "Bootstrap", "MySQL", "JavaScript"],
      color: "from-green-500 to-emerald-500",
      link: "",
      date: "2026 - Present",
      status: "Live & Ongoing"
    },
    {
      title: "Smart Bike Monitor",
      subtitle: "IoT GPS & ECU Tracking System",
      description: "An IoT-based vehicle monitoring system that combines GPS tracking, ECU diagnostics, theft alerts, geo-fencing, and mobile app integration.",
      image: "🛵",
      tech: ["ESP32", "GPS", "Django", "REST API", "IoT"],
      color: "from-blue-500 to-cyan-500",
      link: "",
      date: "2026 - Present",
      status: "Prototype Development"
    }
    ,
    {
      title: 'E-Commerce Platform',
      subtitle: 'Predictive Grocery Marketplace',
      description: 'AI-powered inventory that learns customer patterns. Built with Django backend & modern frontend.',
      image: '📦',
      tech: ['Django', 'Python', 'SQL', 'JavaScript'],
      color: 'from-orange-400 to-red-500',
      link: '',
      date: 'Oct 2025'
    },
    {
      title: 'School Management',
      subtitle: 'Educational Platform',
      description: 'Complete system for students, teachers, attendance, fees & exams. Live at pythonanywhere.',
      image: '🎓',
      tech: ['Django', 'Python', 'SQL'],
      color: 'from-blue-400 to-cyan-500',
      link: '#',
      date: 'Aug 2025'
    }
  ];

  const stats = [
    { number: '4+', label: 'Real-World Projects', icon: '🚀' },
    { number: '4.5+', label: 'Years hands on Experience', icon: '💼' },
    { number: '2028', label: 'MBA Completion', icon: '🎯' },
    { number: '1st', label: 'Paper Presentation', icon: '🏆' }
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans relative overflow-hidden">
      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-xs sm:text-base">
              JA
            </div>
            <span className="font-bold text-sm sm:text-lg hidden sm:block">Jason Antony</span>
          </div>
          
          <div className="hidden md:flex gap-6 sm:gap-8">
            {['About', 'Work', 'Skills', 'Contact'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-700 hover:text-orange-500 font-medium text-sm transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 p-3 space-y-2">
            {['About', 'Work', 'Skills', 'Contact'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
                className="block text-gray-700 hover:text-orange-500 py-2 text-sm"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section - Unique Layout */}
      <section className="pt-20 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Side - Content */}
            <div className="space-y-4 sm:space-y-6 order-2 md:order-1">
              <div className="inline-block">
                <span className="text-xs sm:text-sm font-bold text-orange-500 tracking-widest">FULL STACK DEVELOPER</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Code meets
                <br />
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  Business Magic
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-md">
                I build intelligent web solutions with Python & Django. Also pursuing MBA in HR to bridge tech with organizational excellence.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                <a 
                  href="#work" 
                  className="group px-6 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-sm sm:text-base rounded-lg hover:shadow-lg transition-all flex items-center justify-center sm:justify-start gap-2 w-full sm:w-auto"
                >
                  View My Work <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform hidden sm:block" />
                </a>
                <a 
                  href="mailto:jasonantonyofficial@gmail.com"
                  className="px-6 sm:px-8 py-2.5 sm:py-3 border-2 border-gray-300 text-gray-900 font-bold text-sm sm:text-base rounded-lg hover:border-orange-500 hover:text-orange-500 transition-all text-center"
                >
                  Let's Talk
                </a>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-gray-200">
                {stats.slice(0, 2).map((stat, i) => (
                  <div key={i}>
                    <p className="text-xl sm:text-2xl font-bold text-orange-500">{stat.number}</p>
                    <p className="text-xs sm:text-sm text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Photo with Creative Frame */}
            <div className="order-1 md:order-2 relative mb-8 md:mb-0">
              <div className="relative w-full aspect-square max-w-xs sm:max-w-sm mx-auto">
                {/* Decorative Background Elements */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-200 to-red-200 rounded-2xl sm:rounded-3xl opacity-60"></div>
                <div className="absolute -top-6 sm:-top-8 -right-6 sm:-right-8 w-24 sm:w-32 h-24 sm:h-32 bg-orange-300 rounded-full opacity-30"></div>
                <div className="absolute -bottom-6 sm:-bottom-8 -left-6 sm:-left-8 w-28 sm:w-40 h-28 sm:h-40 bg-red-300 rounded-full opacity-20"></div>

                {/* Photo Container */} 
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden border-4 sm:border-8 border-white shadow-lg sm:shadow-2xl">
                  <img 
                    src="/me.jpg" 
                    alt="Jason Antony"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.style.background = 'linear-gradient(135deg, rgba(249, 115, 22, 0.3), rgba(239, 68, 68, 0.3))';
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Badge */}
                <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-lg sm:shadow-xl border-2 sm:border-4 border-orange-500">
                  <p className="text-xs sm:text-sm font-bold text-gray-900">Python<br/>Full Stack</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl sm:text-3xl mb-2">{stat.icon}</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.number}</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - Bold Cards */}
      <section id="work" className="py-12 sm:py-20 px-4 sm:px-6 center">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 sm:mb-12">
            <p className="text-orange-500 font-bold text-xs sm:text-sm tracking-widest">FEATURED WORK</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-3 sm:mb-4">Projects That Matter</h2>
            <p className="text-gray-600 text-sm sm:text-lg max-w-2xl centre">Real-world applications solving actual problems. From predictive inventory to comprehensive school management.</p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {projects.map((project, idx) => (
              <div 
                key={idx}
                onMouseEnter={() => setHoveredProject(idx)}
                onMouseLeave={() => setHoveredProject(null)}
                className="group bg-white border-2 border-gray-200 rounded-lg sm:rounded-2xl overflow-hidden hover:border-orange-500 transition-all duration-300 hover:shadow-2xl"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Left - Image/Icon */}
                  <div className={`bg-gradient-to-br ${project.color} p-6 sm:p-12 flex items-center justify-center relative overflow-hidden min-h-40 sm:min-h-auto`}>
                    <div className="text-5xl sm:text-8xl opacity-80 group-hover:scale-110 transition-transform duration-300">
                      {project.image}
                    </div>
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-all"></div>
                  </div>

                  {/* Right - Content */}
                  <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-between">
                    <div>
                      <p className="text-orange-500 font-bold text-xs sm:text-sm tracking-widest mb-2">{project.date}</p>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">{project.title}</h3>
                      <p className="text-gray-600 font-medium text-sm sm:text-lg mb-3 sm:mb-4">{project.subtitle}</p>
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">{project.description}</p>
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, i) => (
                          <span key={i} className="px-2.5 sm:px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs sm:text-sm font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                      {project.link && (
                        <a 
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-orange-500 font-bold text-sm sm:text-base hover:gap-3 transition-all"
                        >
                          View Live <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section - Unique Grid */}
      <section id="skills" className="py-12 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12">Technical Arsenal</h2>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            <div className="group">
              <h3 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
                <Code2 size={24} className="text-orange-400" />
                Backend Magic
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {['Python', 'Django', 'Flask', 'SQL'].map((skill, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 sm:p-3 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                    <div className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0"></div>
                    <span className="font-medium text-sm sm:text-base">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="group">
              <h3 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
                <Star size={24} className="text-orange-400" />
                Frontend Craft
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {['HTML/CSS', 'JavaScript', 'Bootstrap'].map((skill, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 sm:p-3 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                    <div className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0"></div>
                    <span className="font-medium text-sm sm:text-base">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="group">
              <h3 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
                <Briefcase size={24} className="text-orange-400" />
                Specialties
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {['E-commerce Systems', 'Inventory Management', 'Team Leadership', 'Problem Solving'].map((skill, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 sm:p-3 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                    <div className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0"></div>
                    <span className="font-medium text-sm sm:text-base">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience */}
      <section id="about" className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Education */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 flex items-center gap-2">
                <BookOpen size={28} className="text-orange-500 flex-shrink-0" />
                Education
              </h3>
              <div className="space-y-4 sm:space-y-6">
                <div className="border-l-4 border-orange-500 pl-4 sm:pl-6 pb-4 sm:pb-6 border-b border-gray-200">
                  <p className="text-orange-500 font-bold text-xs sm:text-sm">2025 - 2028</p>
                  <h4 className="text-lg sm:text-xl font-bold mt-2">MBA in HR</h4>
                  <p className="text-gray-600 text-sm sm:text-base">VELS University • Chennai</p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-2">Bridging Technology & Organizational Excellence</p>
                </div>

                <div className="border-l-4 border-orange-500 pl-4 sm:pl-6 pb-4 sm:pb-6 border-b border-gray-200">
                  <p className="text-orange-500 font-bold text-xs sm:text-sm">2022 - 2025</p>
                  <h4 className="text-lg sm:text-xl font-bold mt-2">B.Sc Computer Science</h4>
                  <p className="text-gray-600 text-sm sm:text-base">Loyola College • Namakkal • 8.4 CGPA</p>
                </div>

                <div className="border-l-4 border-orange-500 pl-4 sm:pl-6">
                  <p className="text-orange-500 font-bold text-xs sm:text-sm">2025</p>
                  <h4 className="text-lg sm:text-xl font-bold mt-2">Python Full Stack Development</h4>
                  <p className="text-gray-600 text-sm sm:text-base">SLA Institute • Hands-on Training</p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 flex items-center gap-2">
                <Briefcase size={28} className="text-orange-500 flex-shrink-0" />
                Experience
              </h3>
              <div className="space-y-4 sm:space-y-6">
                <div className="border-l-4 border-orange-500 pl-4 sm:pl-6 pb-4 sm:pb-6 border-b border-gray-200">
                  <p className="text-orange-500 font-bold text-xs sm:text-sm">AUG 2025 - PRESENT</p>
                  <h4 className="text-lg sm:text-xl font-bold mt-2">Assitant Store Manager</h4>
                  <p className="text-gray-600 text-sm sm:text-base">Blinkit • Chennai</p>
                  <ul className="text-xs sm:text-sm text-gray-700 mt-3 space-y-1">
                    <li>Led high-performance team</li>
                    <li>Managed inventory & operations</li>
                    <li>Improved customer satisfaction</li>
                  </ul>
                </div>

                <div className="border-l-4 border-orange-500 pl-4 sm:pl-6">
                  <p className="text-orange-500 font-bold text-xs sm:text-sm">JUL 2022 - SEP 2024</p>
                  <h4 className="text-lg sm:text-xl font-bold mt-2">Customer Relationship Manager</h4>
                  <p className="text-gray-600 text-sm sm:text-base">Shri Krishna Communications • Salem</p>
                  <ul className="text-xs sm:text-sm text-gray-700 mt-3 space-y-1">
                    <li>✓ Remote technical support</li>
                    <li>✓ Client relationship management</li>
                    <li>✓ Service timeline tracking</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Achievement Highlight */}
          <div className="mt-8 sm:mt-12 bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-lg sm:rounded-2xl p-4 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <span className="text-3xl sm:text-5xl flex-shrink-0">🏆</span>
              <div>
                <h4 className="text-lg sm:text-2xl font-bold text-gray-900">1st Place Paper Presentation</h4>
                <p className="text-gray-600 text-sm sm:text-base mt-1">Topic: "Blockchain" at Sona College of Technology (2024)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-12 sm:py-20 px-4 sm:px-6 bg-gradient-to-r from-orange-500 to-red-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-5 sm:top-10 left-5 sm:left-10 w-24 sm:w-40 h-24 sm:h-40 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-20 w-20 sm:w-32 h-20 sm:h-32 border-2 border-white rounded-lg"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-3 sm:mb-4">Ready to Build Something?</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto">
            I'm always excited about new projects, collaborations, and opportunities to create solutions that matter.
          </p>

          <div className="flex flex-col gap-3 sm:gap-4 justify-center mb-8 sm:mb-12">
            <a 
              href="mailto:jasonantonyofficial@gmail.com"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-orange-500 font-bold rounded-lg hover:shadow-xl transition-all text-sm sm:text-lg w-full sm:w-auto"
            >
              Send Email
            </a>
            <a 
              href="https://linkedin.com/in/jasonanto007"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all text-sm sm:text-lg w-full sm:w-auto"
            >
              Connect on LinkedIn
            </a>
          </div>

          <div className="flex justify-center gap-4 sm:gap-6">
            <a href="https://github.com/Jasonantony" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-200 transition-colors">
              <span className="text-sm sm:text-xl font-bold">GitHub</span>
            </a>
            <a href="https://linkedin.com/in/jasonanto007" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-200 transition-colors">
              <span className="text-lg sm:text-2xl font-bold">in</span>
            </a>
            <a href="mailto:jasonantonyofficial@gmail.com" className="text-white hover:text-gray-200 transition-colors">
              <Mail size={20} className="sm:w-7 sm:h-7" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-6 sm:py-8 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center text-gray-600 text-xs sm:text-sm">
          <p>© 2025 Jason Antony M. Crafted with Code & Creativity.</p>
          <p className="text-xs sm:text-sm mt-2">📍 Salem, India | 📞 +91 9345932806</p>
        </div>
      </footer>
      
      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
};

export default PortfolioUnique;
