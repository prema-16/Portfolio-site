import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const MAIL = 'premanandlondhe16@gmail.com';
const GH = 'https://github.com/prema-16';
const IN = 'https://www.linkedin.com/in/premanand-londhe416/';

const PROJECTS = [
  {
    id: 1,
    name: 'QuickStay',
    desc: 'Full-featured property rental platform with secure authentication, image uploads, and review system.',
    tech: ['Node.js', 'Express', 'MongoDB', 'EJS', 'Passport.js'],
    code: GH + '/QuickStay',
    live: 'https://quickstay-mk8g.onrender.com',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    name: 'Pharma Distributor',
    desc: 'Enterprise inventory management system with real-time sales tracking and analytics.',
    tech: ['React', 'Express', 'MongoDB', 'MySQL'],
    code: GH + '/Padmavati-Pharma',
    live: 'https://padmavatipharma.vercel.app/',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    name: 'GST & EMI Calculator',
    desc: 'Financial calculator tool with instant GST computation and EMI breakdown.',
    tech: ['React', 'Vite', 'CSS3'],
    code: GH + '/GST-EMI-Calculator',
    live: 'https://gst-emi-calculator-six.vercel.app/',
    gradient: 'from-cyan-500 to-teal-500'
  },
  {
    id: 4,
    name: 'E-Commerce Platform',
    desc: 'Complete online shopping experience with Stripe integration and admin dashboard.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    id: 5,
    name: 'Weather Dashboard',
    desc: 'Real-time weather forecasting with location-based data and smooth animations.',
    tech: ['React', 'REST API', 'Framer Motion'],
    gradient: 'from-orange-500 to-amber-500'
  },
];

const SKILLS = [
  { category: 'Frontend', items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'REST API', 'Authentication'] },
  { category: 'Database', items: ['MongoDB', 'MySQL', 'Data Modeling'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vite'] },
];

const EXPERIENCE = [
  { year: '2024', title: 'Started Computer Science', desc: 'Began BSc in Computer Science and learned HTML, CSS fundamentals.' },
  { year: '2025', title: 'Deep Dive into JavaScript', desc: 'Mastered JavaScript, Node.js, Express, and MongoDB through hands-on projects.' },
  { year: '2026', title: 'MERN Stack Mastery', desc: 'Built production-ready applications combining React with backend technologies.' },
];

// 3D Animated Background Sphere
function AnimatedSphere() {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time / 4) * 0.2;
    meshRef.current.rotation.y = Math.sin(time / 2) * 0.3;
    meshRef.current.position.y = Math.sin(time / 1.5) * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere
        ref={meshRef}
        args={[1, 64, 64]}
        scale={hovered ? 1.1 : 1}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <MeshDistortMaterial
          color="#3b82f6"
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
          emissive="#1e40af"
          emissiveIntensity={0.3}
        />
      </Sphere>
      <pointLight position={[2, 2, 2]} intensity={1.5} color="#60a5fa" />
    </Float>
  );
}

// Particle Background
function ParticleField() {
  const pointsRef = useRef();
  const particlesCount = 2000;

  const positions = React.useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.05;
    pointsRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#60a5fa"
        sizeAttenuation
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// 3D Background Scene
function Background3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <ParticleField />
        <AnimatedSphere />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/60 to-slate-950/90" />
    </div>
  );
}

// Animated Navigation
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-950/90 backdrop-blur-xl border-b border-blue-500/20 shadow-lg shadow-blue-500/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="#home"
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
          whileHover={{ scale: 1.05 }}
        >
          Premanand Londhe
        </motion.a>
        
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-all relative group ${
                activeSection === item.href.slice(1)
                  ? 'text-blue-400'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
              <motion.span
                className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400"
                initial={{ width: 0 }}
                animate={{ width: activeSection === item.href.slice(1) ? '100%' : 0 }}
                transition={{ duration: 0.3 }}
              />
            </a>
          ))}
        </div>

        <motion.a
          href="#contact"
          className="hidden md:block px-6 py-2.5 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 rounded-full text-sm font-medium text-white shadow-lg shadow-blue-500/50"
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.6)' }}
          whileTap={{ scale: 0.95 }}
        >
          Get in Touch
        </motion.a>
      </div>
    </motion.nav>
  );
}

// Hero Section with 3D
function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y, opacity }} className="max-w-5xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="mb-6"
        >
          <span className="inline-block px-6 py-3 bg-blue-500/20 border border-blue-400/40 rounded-full text-blue-300 text-sm font-medium mb-8 shadow-lg shadow-blue-500/20 backdrop-blur-sm">
            🚀 Full Stack Developer
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          <motion.span
            className="inline-block bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent"
            animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          >
            Building Digital
          </motion.span>
          <br />
          <motion.span
            className="inline-block bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
            animate={{ 
              backgroundPosition: ['0%', '100%', '0%'],
              textShadow: ['0 0 20px rgba(59, 130, 246, 0.5)', '0 0 40px rgba(59, 130, 246, 0.8)', '0 0 20px rgba(59, 130, 246, 0.5)']
            }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          >
            Experiences
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          I'm Premanand, a full-stack developer specializing in the MERN stack.
          I create scalable, user-centric web applications that make a difference.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <motion.a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 rounded-full text-white font-medium shadow-2xl shadow-blue-500/50"
            whileHover={{ 
              scale: 1.05, 
              y: -5,
              boxShadow: '0 20px 60px rgba(59, 130, 246, 0.6)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            className="px-8 py-4 bg-white/10 border border-white/20 rounded-full text-white font-medium backdrop-blur-sm"
            whileHover={{ 
              scale: 1.05, 
              y: -5,
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              borderColor: 'rgba(255, 255, 255, 0.3)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Me
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex gap-6 justify-center mt-16"
        >
          {[
            { href: GH, label: 'GitHub', icon: '→' },
            { href: IN, label: 'LinkedIn', icon: 'in' },
            { href: `mailto:${MAIL}`, label: 'Email', icon: '@' }
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-300 backdrop-blur-sm"
              whileHover={{ 
                scale: 1.1, 
                y: -5,
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderColor: 'rgba(59, 130, 246, 0.5)',
                color: '#60a5fa',
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)'
              }}
              whileTap={{ scale: 0.9 }}
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-8 h-12 border-2 border-blue-400/50 rounded-full flex justify-center pt-2"
        >
          <motion.div 
            className="w-2 h-3 bg-blue-400 rounded-full"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

// About Section
function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" ref={ref} className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
            My Journey
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            From learning the basics to building production-ready applications
          </p>
        </motion.div>

        <div className="grid gap-8 md:gap-12">
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={exp.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02, x: 10 }}
              className="flex flex-col md:flex-row gap-8 items-start group cursor-pointer"
            >
              <motion.div 
                className="flex-shrink-0"
                whileHover={{ rotate: 5, scale: 1.1 }}
              >
                <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 border border-blue-400/30 flex items-center justify-center backdrop-blur-sm shadow-lg shadow-blue-500/20">
                  <span className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    {exp.year}
                  </span>
                </div>
              </motion.div>
              <div className="flex-1 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm group-hover:bg-white/10 group-hover:border-blue-400/30 transition-all">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {exp.title}
                </h3>
                <p className="text-lg text-slate-300 leading-relaxed">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Skills Section with floating animations
function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="skills" ref={ref} className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.03, 
                y: -10,
                boxShadow: '0 20px 60px rgba(59, 130, 246, 0.3)'
              }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-blue-400/40 transition-all group"
            >
              <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-blue-400 transition-colors">
                {skill.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skill.items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
                    whileHover={{ 
                      scale: 1.1, 
                      y: -5,
                      boxShadow: '0 10px 20px rgba(59, 130, 246, 0.3)'
                    }}
                    className="px-4 py-2 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-sm font-medium hover:bg-blue-500/30 transition-all cursor-default"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Projects Section with 3D card effect
function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" ref={ref} className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Real-world applications showcasing my technical expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, inView }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: -15 }}
      animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ 
        y: -15, 
        scale: 1.03,
        boxShadow: '0 30px 60px rgba(59, 130, 246, 0.4)'
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-sm overflow-hidden cursor-pointer"
    >
      {/* Animated gradient overlay */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
        animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Accent line */}
      <motion.div
        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
      />

      <div className="relative z-10">
        <motion.h3 
          className="text-2xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors"
          animate={isHovered ? { x: [0, 5, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          {project.name}
        </motion.h3>
        
        <p className="text-slate-300 mb-6 leading-relaxed">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
              className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs text-slate-300"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {(project.live || project.code) && (
          <div className="flex gap-4">
            {project.live && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                whileHover={{ x: 5 }}
              >
                Live Demo →
              </motion.a>
            )}
            {project.code && (
              <motion.a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                whileHover={{ x: 5 }}
              >
                View Code →
              </motion.a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Contact Section
function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="contact" ref={ref} className="py-32 px-6 min-h-screen flex items-center relative">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="p-10 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-sm"
        >
          <div className="grid gap-6 mb-8">
            {[
              { label: 'Email', value: MAIL, href: `mailto:${MAIL}`, icon: '@' },
              { label: 'Phone', value: '+91 8624853376', href: 'tel:+918624853376', icon: '☎' },
              { label: 'GitHub', value: 'prema-16', href: GH, icon: '→' },
              { label: 'LinkedIn', value: 'Premanand Londhe', href: IN, icon: 'in' },
            ].map((contact, i) => (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                whileHover={{ 
                  x: 10, 
                  scale: 1.02,
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderColor: 'rgba(59, 130, 246, 0.5)'
                }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-500/20 text-blue-400 group-hover:bg-blue-500/30 transition-colors">
                  {contact.icon}
                </div>
                <div className="flex-1">
                  <div className="text-sm text-slate-500">{contact.label}</div>
                  <div className="text-white font-medium">{contact.value}</div>
                </div>
                <motion.div 
                  className="text-slate-400 group-hover:text-white transition-colors"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  →
                </motion.div>
              </motion.a>
            ))}
          </div>

          <motion.a
            href={`mailto:${MAIL}`}
            className="block w-full px-8 py-4 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 rounded-full text-white font-medium text-center shadow-2xl shadow-blue-500/50"
            whileHover={{ 
              scale: 1.02, 
              y: -3,
              boxShadow: '0 30px 60px rgba(59, 130, 246, 0.6)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            Send Me an Email
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-6 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto text-center text-slate-400">
        <p>© 2026 Premanand Londhe. Built with React, Three.js, Framer Motion & Tailwind CSS.</p>
      </div>
    </footer>
  );
}

// Main Component
export default function RealisticAnimated() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <Background3D />
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
