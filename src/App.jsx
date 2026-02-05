import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, ChevronDown, ExternalLink, Code, Database, Terminal, Smartphone, Award, BookOpen, Briefcase, Users } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navigation styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const NavLink = ({ id, label }) => (
    <button
      onClick={() => scrollToSection(id)}
      className={`text-sm font-medium transition-colors duration-300 ${
        activeSection === id ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-blue-100 selection:text-blue-900">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-5xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">AR.</h1>
          <div className="hidden md:flex gap-8">
            <NavLink id="home" label="Home" />
            <NavLink id="about" label="About" />
            <NavLink id="experience" label="Experience" />
            <NavLink id="awards" label="Awards" />
          </div>
          <button 
            onClick={() => window.location.href = 'mailto:aiskaramadya01@gmail.com'}
            className="px-5 py-2 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-slate-800 transition-all transform hover:scale-105"
          >
            Contact Me
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="inline-block px-3 py-1 mb-6 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full border border-blue-100">
            Information Systems Student
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-6">
            Bridging complex logic <br className="hidden md:block" />
            <span className="text-slate-400">with user-friendly design.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
            Hi, I'm <span className="text-slate-900 font-semibold">Aiska Ramadya</span>. 
            I combine my background in Machine Learning and Python with a passion for 
            Mobile & Front-End Development to build intuitive digital experiences.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-blue-200 transition-all text-slate-700">
              <Linkedin size={20} className="text-blue-600" />
              <span>LinkedIn</span>
            </a>
            <a href="mailto:aiskaramadya01@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-blue-200 transition-all text-slate-700">
              <Mail size={20} className="text-rose-500" />
              <span>Email</span>
            </a>
            <button onClick={() => scrollToSection('experience')} className="flex items-center gap-2 px-6 py-3 text-slate-500 hover:text-slate-900 transition-colors">
              <span>View Portfolio</span>
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Stats / Quick Info */}
      <section className="border-y border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-3xl font-bold text-slate-900">3.93</h3>
            <p className="text-sm text-slate-500 mt-1">GPA Score</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-900">ML + UI</h3>
            <p className="text-sm text-slate-500 mt-1">Focus Area</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-900">Flutter</h3>
            <p className="text-sm text-slate-500 mt-1">Mobile Dev</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-900">Jakarta</h3>
            <p className="text-sm text-slate-500 mt-1">Based in</p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Technical Arsenal</h2>
            <p className="text-slate-600 max-w-2xl">
              My technical foundation allows me to handle both the logic behind the scenes and the pixels on the screen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Terminal className="text-blue-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'C++', 'Dart', 'SQL', 'HTML/CSS'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-50 text-slate-600 text-sm rounded-md border border-slate-100">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                <Smartphone className="text-purple-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {['Flutter', 'Android Studio', 'React (Learning)'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-50 text-slate-600 text-sm rounded-md border border-slate-100">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                <Database className="text-emerald-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Tools & Ops</h3>
              <div className="flex flex-wrap gap-2">
                {['MySQL', 'Excel', 'Hardware Troubleshooting', 'System Maintenance'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-50 text-slate-600 text-sm rounded-md border border-slate-100">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-white border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-12">Journey So Far</h2>
          
          <div className="space-y-12">
            {/* Experience Item 1 */}
            <div className="flex flex-col md:flex-row gap-4 md:gap-12 group">
              <div className="md:w-1/4">
                <span className="text-sm font-semibold text-slate-400">Aug 2025 - Present</span>
                <h3 className="font-bold text-slate-900 mt-1">Laboratory Assistant</h3>
                <p className="text-sm text-blue-600">Data Monetize Lab</p>
              </div>
              <div className="md:w-3/4">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 group-hover:border-blue-100 transition-colors">
                   <ul className="space-y-3">
                     <li className="flex gap-3 text-slate-600">
                       <span className="mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0"></span>
                       <span>Troubleshooting and repairing malfunctioning computers and peripheral devices.</span>
                     </li>
                     <li className="flex gap-3 text-slate-600">
                       <span className="mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0"></span>
                       <span>Performing routine hardware and software maintenance to ensure lab efficiency.</span>
                     </li>
                     <li className="flex gap-3 text-slate-600">
                       <span className="mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0"></span>
                       <span>Installing and configuring software applications for academic use.</span>
                     </li>
                   </ul>
                </div>
              </div>
            </div>

            {/* Experience Item 2 */}
            <div className="flex flex-col md:flex-row gap-4 md:gap-12 group">
              <div className="md:w-1/4">
                <span className="text-sm font-semibold text-slate-400">Mar 2023 - Present</span>
                <h3 className="font-bold text-slate-900 mt-1">Public Relations</h3>
                <p className="text-sm text-purple-600">Digital Innovation Community</p>
              </div>
              <div className="md:w-3/4">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 group-hover:border-purple-100 transition-colors">
                   <ul className="space-y-3">
                     <li className="flex gap-3 text-slate-600">
                       <span className="mt-1.5 w-1.5 h-1.5 bg-purple-400 rounded-full flex-shrink-0"></span>
                       <span>Connecting students with digital innovation opportunities and competitions.</span>
                     </li>
                     <li className="flex gap-3 text-slate-600">
                       <span className="mt-1.5 w-1.5 h-1.5 bg-purple-400 rounded-full flex-shrink-0"></span>
                       <span>Building bridges between students and industry experts for knowledge sharing.</span>
                     </li>
                   </ul>
                </div>
              </div>
            </div>

             {/* Experience Item 3 */}
             <div className="flex flex-col md:flex-row gap-4 md:gap-12 group">
              <div className="md:w-1/4">
                <span className="text-sm font-semibold text-slate-400">Sep 2024 - 2025</span>
                <h3 className="font-bold text-slate-900 mt-1">Press Member</h3>
                <p className="text-sm text-orange-600">UNAS FEST 2025</p>
              </div>
              <div className="md:w-3/4">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 group-hover:border-orange-100 transition-colors">
                   <p className="text-slate-600 mb-2">Executed content strategies and creative writing for festival media, significantly enhancing the event's visibility across campus-wide digital platforms.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Awards & Education */}
      <section id="awards" className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Education Column */}
          <div>
             <div className="flex items-center gap-3 mb-8">
                <BookOpen className="text-slate-900" size={24} />
                <h2 className="text-2xl font-bold text-slate-900">Education</h2>
             </div>
             <div className="pl-4 border-l-2 border-slate-200">
                <div className="relative">
                  <span className="absolute -left-[21px] top-1 w-3 h-3 bg-blue-500 rounded-full ring-4 ring-white"></span>
                  <h3 className="text-lg font-bold text-slate-900">Universitas Nasional (UNAS)</h3>
                  <p className="text-slate-500 mb-2">Information Systems • 2023 - Present</p>
                  <div className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-semibold">
                    GPA: 3.93 / 4.00
                  </div>
                </div>
             </div>
          </div>

          {/* Awards Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
                <Award className="text-slate-900" size={24} />
                <h2 className="text-2xl font-bold text-slate-900">Honors & Awards</h2>
             </div>
             <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 bg-yellow-100 p-2 rounded-lg h-fit">
                    <Award size={16} className="text-yellow-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">1st Rank Best Student (Class of 2023)</h4>
                    <p className="text-sm text-slate-500">October 2025 & September 2024</p>
                    <p className="text-sm text-slate-600 mt-1">Awarded for highest academic performance in the cohort.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 bg-blue-100 p-2 rounded-lg h-fit">
                    <Users size={16} className="text-blue-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Participant, Indonesian Vizz Idol 2025</h4>
                    <p className="text-sm text-slate-500">Zenith Academy & PT Solusi Digital Kreasindo</p>
                    <p className="text-sm text-slate-600 mt-1">National data visualization competition focusing on dashboarding.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 bg-purple-100 p-2 rounded-lg h-fit">
                    <Briefcase size={16} className="text-purple-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Event Moderator</h4>
                    <p className="text-sm text-slate-500">ICETISI 2025</p>
                    <p className="text-sm text-slate-600 mt-1">Facilitated high-level Q&A sessions for international participants.</p>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">Aiska Ramadya</h2>
            <p className="text-sm">Building logic, designing experiences.</p>
          </div>
          
          <div className="flex gap-6">
             <a href="https://linkedin.com" className="hover:text-white transition-colors">LinkedIn</a>
             <a href="mailto:aiskaramadya01@gmail.com" className="hover:text-white transition-colors">Email</a>
             <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          © {new Date().getFullYear()} Aiska Ramadya. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;