import React, { useCallback } from 'react';
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import { Tilt } from 'react-tilt';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

// --- ICONS IMPORT (SAFE & STABLE ICONS) ---
// Using mostly FontAwesome (Fa) to avoid crashes
import { 
  FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaReact, FaNodeJs, FaDatabase, FaCode, 
  FaGitAlt, FaServer, FaLock, FaLayerGroup, FaEdit, FaPaperPlane, FaBox, FaGlobe 
} from 'react-icons/fa';
import { SiMongodb, SiExpress, SiJavascript, SiHtml5, SiCss3 } from 'react-icons/si';


 

// --- TILT OPTIONS ---
const defaultOptions = {
  reverse: false,
  max: 35,
  perspective: 1000,
  scale: 1.1,
  speed: 1000,
  transition: true,
  axis: null,
  reset: true,
  easing: "cubic-bezier(.03,.98,.52,.99)",
}

const App = () => {
  
  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  return (
    <div className="bg-[#0b0c10] min-h-screen text-[#66fcf1] font-sans selection:bg-[#45a29e] selection:text-white overflow-x-hidden relative">
      
      {/* --- PARTICLES --- */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: { value: "#0b0c10" } },
          fpsLimit: 120,
          interactivity: {
            events: { onClick: { enable: true, mode: "push" }, onHover: { enable: true, mode: "repulse" }, resize: true },
            modes: { push: { quantity: 4 }, repulse: { distance: 100, duration: 0.4 } },
          },
          particles: {
            color: { value: "#66fcf1" },
            links: { color: "#45a29e", distance: 150, enable: true, opacity: 0.5, width: 1 },
            move: { enable: true, speed: 2 },
            number: { density: { enable: true, area: 800 }, value: 80 },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
        className="absolute inset-0 z-0"
      />

      <div className="relative z-10">
        
        {/* --- NAVBAR --- */}
        <nav className="fixed w-full top-0 bg-[#0b0c10]/80 backdrop-blur-md border-b border-[#45a29e]/20 px-6 py-4 flex justify-between items-center z-50">
          <h1 className="text-3xl font-bold tracking-tighter hover:text-white transition-colors cursor-pointer">
            Jayasurya<span className="text-white">  M</span>
          </h1>
          <div className="hidden md:flex gap-8 text-sm font-semibold tracking-wide">
            {['Home', 'About', 'Projects', 'Contact'].map((item) => (
              <Link key={item} to={item.toLowerCase()} smooth={true} duration={500} className="cursor-pointer hover:text-white hover:scale-110 transition-all">
                {item.toUpperCase()}
              </Link>
            ))}
            <a href="/resume.pdf" download="Jayasurya_Resume.pdf" target="_blank" className="border border-[#66fcf1] px-4 py-1 rounded hover:bg-[#66fcf1] hover:text-black transition-all">
              RESUME
            </a>
          </div>
        </nav>

        {/* --- HERO SECTION --- */}
        <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-4">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.8 }} className="mb-6 relative">
            <div className="w-60 h-72 rounded-full border-4 border-[#66fcf1] overflow-hidden shadow-[0_0_20px_#66fcf1] mx-auto relative z-10">
             <img 
  src="./assets/profile.jpg"  /* 👈 Direct Link to public folder */
  alt="Profile" 
  className="w-full h-full object-cover" 
/>
            </div>
            <div className="absolute top-0 left-0 w-56 h-56 bg-[#66fcf1] rounded-full opacity-20 animate-ping"></div>
          </motion.div>

          <h2 className="text-xl md:text-2xl text-[#c5c6c7] mb-2 font-mono">Hi, I'm Jayasurya M</h2>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-[0_0_10px_rgba(102,252,241,0.5)]">
            
            <span className="text-[#66fcf1]">
              <Typewriter words={[' I am a MERN Stack Developer', 'I Have Built Full Stack Projects Using API & CRUD operations','I Have Strong Knowledge Of Databases And Backend Logic ']} loop={0} cursor cursorStyle='_' typeSpeed={70} deleteSpeed={50} delaySpeed={1000} />
            </span>
          </h1>
          
          <div className="flex gap-4">
             <Link to="projects" smooth={true} className="bg-[#66fcf1] text-black font-bold px-8 py-3 rounded-full hover:shadow-[0_0_20px_#66fcf1] transition-all cursor-pointer">View Projects</Link>
             <a 
  href="/resume.pdf" 
  download="Jayasurya_Resume.pdf" 
  className="border-2 border-[#66fcf1] text-[#66fcf1] font-bold px-8 py-3 rounded-full hover:bg-[#66fcf1]/10 transition-all"
>
  Download Resume
</a>  
          </div>
        </section>

        {/* --- SKILLS SECTION (FULL ARSENAL) --- */}
        <section id="about" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12 text-center decoration-[#66fcf1] underline underline-offset-8">Tech Arsenal</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 text-center">
              {[
                // Basic & MERN
                { icon: <SiHtml5 size={40} />, name: "HTML", color: "#E34F26" },
                { icon: <SiCss3 size={40} />, name: "CSS", color: "#1572B6" },
                { icon: <SiJavascript size={40} />, name: "JavaScript", color: "#F7DF1E" },
                { icon: <FaReact size={40} />, name: "React", color: "#61DAFB" },
                { icon: <FaNodeJs size={40} />, name: "Node.js", color: "#339933" },
                { icon: <SiExpress size={40} />, name: "Express", color: "#fff" },
                { icon: <SiMongodb size={40} />, name: "MongoDB", color: "#47A248" },
                { icon: <FaDatabase size={40} />, name: "SQL", color: "#00758F" },

                // Concepts & Tools (Using Safe Icons)
                { icon: <FaGlobe size={40} />, name: "REST API", color: "#61DAFB" },
                { icon: <FaLock size={40} />, name: "JWT Auth", color: "#FFD700" },
                { icon: <FaLayerGroup size={40} />, name: "MVC Arch", color: "#fff" },
                { icon: <FaEdit size={40} />, name: "CRUD Ops", color: "#64ffda" },
                { icon: <FaGitAlt size={40} />, name: "Git", color: "#F05032" },
                { icon: <FaGithub size={40} />, name: "GitHub", color: "#fff" },
                { icon: <FaPaperPlane size={40} />, name: "Postman", color: "#FF6C37" },
                { icon: <FaCode size={40} />, name: "VS Code", color: "#007ACC" },
                { icon: <FaBox size={40} />, name: "NPM", color: "#CB3837" },
                { icon: <FaServer size={40} />, name: "API Integration", color: "#66fcf1" },

              ].map((skill, i) => (
                <Tilt key={i} options={defaultOptions} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-white/10 hover:border-[#66fcf1] transition-all group">
                   <div className="flex justify-center mb-3 group-hover:scale-110 transition-transform" style={{color: skill.color}}>{skill.icon}</div>
                   <p className="font-bold text-[#c5c6c7] text-sm">{skill.name}</p>
                </Tilt>
              ))}
            </div>
          </div>
        </section>

        {/* --- PROJECTS --- */}
        <section id="projects" className="py-20 px-6 bg-black/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12 text-center decoration-[#66fcf1] underline underline-offset-8">Featured Work</h2>
            <div className="grid md:grid-cols-2 gap-10">
              {/* Project 1 */}
              <Tilt options={defaultOptions} className="bg-[#1f2833] rounded-2xl overflow-hidden shadow-2xl group border border-transparent hover:border-[#66fcf1] transition-all">
                <div className="h-64 overflow-hidden relative">
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500 z-10"></div>
                   <img src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80" alt="Job Finder" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-8 relative z-20">
                  <h3 className="text-2xl font-bold text-white mb-2">Job Finder Pro</h3>
                  <p className="text-[#c5c6c7] mb-4 text-sm leading-relaxed">Advanced job portal with MERN stack & JWT Security.</p>
                  <div className="flex gap-4">
                    <a href="https://github.com/Jayasurya-git2003" target="_blank" className="flex items-center gap-2 text-white hover:text-[#66fcf1] transition-colors"><FaGithub /> Code</a>
                  </div>
                </div>
              </Tilt>
              {/* Project 2 */}
              <Tilt options={defaultOptions} className="bg-[#1f2833] rounded-2xl overflow-hidden shadow-2xl group border border-transparent hover:border-[#66fcf1] transition-all">
                <div className="h-64 overflow-hidden relative">
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500 z-10"></div>
                   <img src="https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80" alt="E-Commerce" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-8 relative z-20">
                  <h3 className="text-2xl font-bold text-white mb-2">Neon E-Commerce</h3>
                  <p className="text-[#c5c6c7] mb-4 text-sm leading-relaxed">Futuristic shopping experience with Redux & Payment Gateway.</p>
                  <div className="flex gap-4">
                    <a href="https://github.com/Jayasurya-git2003" target="_blank" className="flex items-center gap-2 text-white hover:text-[#66fcf1] transition-colors"><FaGithub /> Code</a>
                  </div>
                </div>
              </Tilt>
            </div>
          </div>
        </section>

        {/* --- CONTACT (NEON CARDS) --- */}
        <section id="contact" className="py-24 text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-5xl mx-auto px-6">
             <h2 className="text-4xl font-bold text-white mb-12 decoration-[#66fcf1] underline underline-offset-8">Get In Touch</h2>
             <div className="grid md:grid-cols-2 gap-6">
                <a href="tel:+918610107919" className="flex items-center gap-5 bg-[#1f2833] p-6 rounded-xl border border-transparent hover:border-[#66fcf1] group transition-all hover:shadow-[0_0_15px_rgba(102,252,241,0.2)]">
                    <div className="p-4 bg-[#0b0c10] rounded-full text-[#66fcf1] group-hover:scale-110 transition-transform border border-[#66fcf1]/20"><FaPhone size={24} /></div>
                    <div className="text-left"><p className="text-xs text-[#c5c6c7] font-mono mb-1">PHONE</p><p className="text-white font-bold text-lg group-hover:text-[#66fcf1]">+91 8610107919</p></div>
                </a>
                <a href="mailto:jayasurya.lead@gmail.com" className="flex items-center gap-5 bg-[#1f2833] p-6 rounded-xl border border-transparent hover:border-[#66fcf1] group transition-all hover:shadow-[0_0_15px_rgba(102,252,241,0.2)]">
                    <div className="p-4 bg-[#0b0c10] rounded-full text-[#66fcf1] group-hover:scale-110 transition-transform border border-[#66fcf1]/20"><FaEnvelope size={24} /></div>
                    <div className="text-left"><p className="text-xs text-[#c5c6c7] font-mono mb-1">EMAIL</p><p className="text-white font-bold text-lg group-hover:text-[#66fcf1]">jayasurya.lead@gmail.com</p></div>
                </a>
                <a href="https://linkedin.com/in/jayasurya-m-71972b2a4" target="_blank" className="flex items-center gap-5 bg-[#1f2833] p-6 rounded-xl border border-transparent hover:border-[#66fcf1] group transition-all hover:shadow-[0_0_15px_rgba(102,252,241,0.2)]">
                    <div className="p-4 bg-[#0b0c10] rounded-full text-[#66fcf1] group-hover:scale-110 transition-transform border border-[#66fcf1]/20"><FaLinkedin size={24} /></div>
                    <div className="text-left"><p className="text-xs text-[#c5c6c7] font-mono mb-1">LINKEDIN</p><p className="text-white font-bold text-lg group-hover:text-[#66fcf1]">Jayasurya M</p></div>
                </a>
                <a href="https://github.com/Jayasurya-git2003" target="_blank" className="flex items-center gap-5 bg-[#1f2833] p-6 rounded-xl border border-transparent hover:border-[#66fcf1] group transition-all hover:shadow-[0_0_15px_rgba(102,252,241,0.2)]">
                    <div className="p-4 bg-[#0b0c10] rounded-full text-[#66fcf1] group-hover:scale-110 transition-transform border border-[#66fcf1]/20"><FaGithub size={24} /></div>
                    <div className="text-left"><p className="text-xs text-[#c5c6c7] font-mono mb-1">GITHUB</p><p className="text-white font-bold text-lg group-hover:text-[#66fcf1]">Jayasurya-git2003</p></div>
                </a>
             </div>
          </motion.div>
        </section>

        <footer className="py-6 text-center text-sm text-[#45a29e] bg-[#0b0c10]"><p>Designed by <span className="text-[#66fcf1]">Jayasurya M</span></p></footer>

      </div>
    </div>
  );
};

export default App;