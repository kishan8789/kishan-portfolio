import React, { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, Code2, Database, Layout, Terminal, Phone, GraduationCap, Award, Briefcase, ChevronDown } from "lucide-react";
import placementCV from "./static/placement cv.pdf";

export default function Portfolio() {
  const [showCVMenu, setShowCVMenu] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent cursor-pointer">
            &lt;Kishan /&gt;
          </h1>
          <div className="hidden md:flex gap-6 font-medium text-slate-300">
            <a href="#about" className="hover:text-indigo-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-indigo-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
            <a href="#education" className="hover:text-indigo-400 transition-colors">Education</a>
            <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 px-5 max-w-6xl mx-auto flex flex-col items-center text-center min-h-[80vh] justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-1 mb-8"
        >
          <div className="w-full h-full bg-slate-800 rounded-full flex items-center justify-center text-4xl">
            👨‍💻
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight"
        >
          Hi, I'm <span className="text-indigo-400">Kishan Kumar</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-xl md:text-2xl text-slate-400 max-w-2xl"
        >
          B.Tech CSE Student at Lovely Professional University. A versatile developer passionate about Software Engineering, GenAI, and Full Stack Development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex gap-4"
        >
          <a href="#projects" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg shadow-indigo-500/30">
            View Projects
          </a>
          <div className="relative">
            <button
              onClick={() => setShowCVMenu(!showCVMenu)}
              className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2"
            >
              Download CV
              <ChevronDown size={18} className={`transition-transform ${showCVMenu ? 'rotate-180' : ''}`} />
            </button>
            {showCVMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-10 w-56"
              >
                <a
                  href="/resume.pdf"
                  download="resume.pdf"
                  className="block px-4 py-3 hover:bg-slate-700 text-white transition-colors first:rounded-t-lg border-b border-slate-700 last:border-b-0"
                  onClick={() => setShowCVMenu(false)}
                >
                  📄 General Resume
                </a>
                <a
                  href={placementCV}
                  download="placement-cv.pdf"
                  className="block px-4 py-3 hover:bg-slate-700 text-white transition-colors last:rounded-b-lg"
                  onClick={() => setShowCVMenu(false)}
                >
                  🎯 Placement CV
                </a>
              </motion.div>
            )}
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-slate-800/50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Technical Arsenal</h2>
            <div className="w-20 h-1 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {/* Languages */}
            <motion.div variants={itemVariants} className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-colors">
              <Terminal className="w-10 h-10 text-emerald-400 mb-4" />
              <h3 className="text-xl font-bold mb-4">Programming Languages</h3>
              <div className="flex flex-wrap gap-2">
                {["C++", "Python", "Java", "TypeScript", "JavaScript"].map(skill => (
                  <span key={skill} className="bg-slate-900 text-slate-300 px-3 py-1 rounded-md text-sm border border-slate-700">{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Web Technologies */}
            <motion.div variants={itemVariants} className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-colors">
              <Layout className="w-10 h-10 text-indigo-400 mb-4" />
              <h3 className="text-xl font-bold mb-4">Web & Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {["React.js", "Node.js", "Express.js", "Spring Boot", "Django", "Flask", "GenAI", "HTML/CSS"].map(skill => (
                  <span key={skill} className="bg-slate-900 text-slate-300 px-3 py-1 rounded-md text-sm border border-slate-700">{skill}</span>
                ))}
              </div>
            </motion.div>

            {/* Tools & Soft Skills */}
            <motion.div variants={itemVariants} className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-colors">
              <Database className="w-10 h-10 text-purple-400 mb-4" />
              <h3 className="text-xl font-bold mb-4">Tools & Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {["Git & GitHub", "VS Code", "Jupyter", "Eclipse", "Postman", "API Integration", "Leadership", "Problem-Solving"].map(skill => (
                  <span key={skill} className="bg-slate-900 text-slate-300 px-3 py-1 rounded-md text-sm border border-slate-700">{skill}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
            <div className="w-20 h-1 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <motion.div whileHover={{ y: -10 }} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 flex flex-col">
              <div className="p-6 flex-1 flex flex-col">
                <Code2 className="w-10 h-10 text-indigo-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Health Scanner AI</h3>
                <p className="text-slate-400 text-sm mb-4 flex-1">
                  AI-driven platform that meticulously analyzes user biometric data to curate bespoke nutrition plans and tailored grocery recommendations. Integrated external health APIs to streamline data processing workflows.
                </p>
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="text-xs font-medium text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded">Node.js</span>
                  <span className="text-xs font-medium text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded">TypeScript</span>
                  <span className="text-xs font-medium text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded">MongoDB / SQL</span>
                  <span className="text-xs font-medium text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded">JWT</span>
                </div>
                <div className="flex gap-4 pt-4 border-t border-slate-700">
                  <a href="https://helath-scanner-ai.onrender.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-indigo-400 transition-colors"><ExternalLink size={16} /> Live Demo</a>
                  <a href="#" className="flex items-center gap-2 text-sm hover:text-indigo-400 transition-colors"><Github size={16} /> GitHub Code</a>
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div whileHover={{ y: -10 }} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 flex flex-col">
              <div className="p-6 flex-1 flex flex-col">
                <Layout className="w-10 h-10 text-emerald-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Crop Monitoring & Farmer Support</h3>
                <p className="text-slate-400 text-sm mb-4 flex-1">
                  Developed a web-based platform to help farmers monitor crop growth, field conditions, and farming activities. Created backend modules in PHP to manage crop records and integrated MySQL for smooth data retrieval.
                </p>
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">HTML/CSS/JS</span>
                  <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">PHP</span>
                  <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">MySQL</span>
                </div>
                <div className="flex gap-4 pt-4 border-t border-slate-700">
                  <a href="https://ai-crop-analyzer-1.onrender.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-emerald-400 transition-colors"><ExternalLink size={16} /> Live Demo</a>
                  <a href="#" className="flex items-center gap-2 text-sm hover:text-emerald-400 transition-colors"><Github size={16} /> GitHub Code</a>
                </div>
              </div>
            </motion.div>

            {/* Project 3 */}
            <motion.div whileHover={{ y: -10 }} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 flex flex-col">
              <div className="p-6 flex-1 flex flex-col">
                <Terminal className="w-10 h-10 text-purple-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">CPU Job Scheduling Simulator</h3>
                <p className="text-slate-400 text-sm mb-4 flex-1">
                  Built a simulator implementing major CPU scheduling algorithms: FCFS, SJF, Round Robin, and Priority Scheduling. Designed logic to calculate key performance metrics and added Gantt chart visualizations.
                </p>
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="text-xs font-medium text-purple-400 bg-purple-400/10 px-2 py-1 rounded">Python</span>
                  <span className="text-xs font-medium text-purple-400 bg-purple-400/10 px-2 py-1 rounded">DSA</span>
                  <span className="text-xs font-medium text-purple-400 bg-purple-400/10 px-2 py-1 rounded">Algorithms</span>
                </div>
                <div className="flex gap-4 pt-4 border-t border-slate-700">
                  <a href="#" className="flex items-center gap-2 text-sm hover:text-purple-400 transition-colors"><Github size={16} /> GitHub Code</a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education & Training Section */}
      <section id="education" className="py-20 bg-slate-800/50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Education & Training</h2>
            <div className="w-20 h-1 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Education Timeline */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2"><GraduationCap className="text-indigo-400" /> Academics</h3>
              <div className="space-y-6 border-l-2 border-slate-700 ml-3 pl-6">
                <div className="relative">
                  <div className="absolute w-4 h-4 bg-indigo-500 rounded-full -left-[31px] top-1"></div>
                  <h4 className="text-lg font-bold">B.Tech in Computer Science and Engineering</h4>
                  <p className="text-indigo-400 font-medium">Lovely Professional University, Punjab</p>
                  <p className="text-slate-400 text-sm">Aug 2023 - Present | CGPA: 5.68</p>
                </div>
                <div className="relative">
                  <div className="absolute w-4 h-4 bg-slate-600 rounded-full -left-[31px] top-1"></div>
                  <h4 className="text-lg font-bold">Intermediate (12th)</h4>
                  <p className="text-slate-300 font-medium">Indian Public School | Purnia, Bihar</p>
                  <p className="text-slate-400 text-sm">Apr 2021 - Mar 2022 | Percentage: 68%</p>
                </div>
                <div className="relative">
                  <div className="absolute w-4 h-4 bg-slate-600 rounded-full -left-[31px] top-1"></div>
                  <h4 className="text-lg font-bold">Matriculation (10th)</h4>
                  <p className="text-slate-300 font-medium">Saint Peter's School | Purnia, Bihar</p>
                  <p className="text-slate-400 text-sm">Apr 2019 - Mar 2020 | Percentage: 72.4%</p>
                </div>
              </div>
            </div>

            {/* Training & Certifications */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2"><Briefcase className="text-emerald-400" /> Training & Experience</h3>
              <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 mb-6">
                <h4 className="text-lg font-bold text-white">Data Structures and Algorithms (C++)</h4>
                <p className="text-emerald-400 font-medium text-sm mb-2">Lovely Professional University | Jun - Jul 2025</p>
                <ul className="list-disc list-inside text-slate-400 text-sm space-y-1 mb-4">
                  <li>Completed summer training focusing on core DSA concepts.</li>
                  <li>Mastered arrays, linked lists, stacks, queues, trees, and graphs.</li>
                  <li>Practiced sorting, searching algorithms, recursion, and time-space complexity analysis.</li>
                </ul>
                <img src="./src/static/dsa.png" alt="DSA Certificate" className="w-full h-auto rounded-lg border border-slate-600 shadow-lg" />
              </div>

              <h3 className="text-2xl font-bold mb-6 mt-10 flex items-center gap-2"><Award className="text-purple-400" /> Achievements & Certs</h3>
              <div className="space-y-4">
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-start gap-4">
                  <Award className="text-yellow-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold">Hackathon Finalist</h4>
                    <p className="text-slate-400 text-sm mb-3">Selected as a finalist out of 50+ Teams for building a Best Prototype.</p>
                    <img src="./src/static/trainning.png" alt="Hackathon Certificate" className="w-full h-auto rounded-lg border border-slate-600 shadow-lg" />
                  </div>
                </div>
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-start gap-4">
                  <Award className="text-slate-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold">Football Competition Runner-up</h4>
                    <p className="text-slate-400 text-sm">Won a trophy as 1st runner-up among 5 districts.</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="bg-slate-900 px-3 py-2 border border-slate-700 rounded text-sm text-slate-300">🏅 AI/ML & Data Science (Udemy)</span>
                  <span className="bg-slate-900 px-3 py-2 border border-slate-700 rounded text-sm text-slate-300">🏅 DevOps (Udemy)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Connect</h2>
          <p className="text-slate-400 mb-10">I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a href="mailto:bhimakumar926279@gmail.com" className="flex items-center gap-3 bg-indigo-600 border border-indigo-600 px-6 py-4 rounded-xl hover:bg-indigo-700 transition-all w-full md:w-auto text-white">
              <Mail />
              <span className="font-medium">bhimakumar926279@gmail.com</span>
            </a>
            <a href="tel:+918789610886" className="flex items-center gap-3 bg-slate-800 border border-slate-700 px-6 py-4 rounded-xl hover:border-emerald-500 hover:text-emerald-400 transition-all w-full md:w-auto">
              <Phone />
              <span className="font-medium">+91-8789610886</span>
            </a>
            <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-slate-800 border border-slate-700 px-6 py-4 rounded-xl hover:border-blue-500 hover:text-blue-400 transition-all w-full md:w-auto">
              <Linkedin />
              <span className="font-medium">LinkedIn</span>
            </a>
            <a href="https://github.com/yourgithub" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-slate-800 border border-slate-700 px-6 py-4 rounded-xl hover:border-slate-300 hover:text-white transition-all w-full md:w-auto">
              <Github />
              <span className="font-medium">GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 border-t border-slate-800">
        <p>© {new Date().getFullYear()} Kishan Kumar. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
}