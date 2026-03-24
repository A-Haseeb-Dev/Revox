
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { 
  ArrowUpRight, 
  Play, 
  Plus, 
  Minus, 
  ArrowRight, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Menu,
  X,
  Star,
  Zap,
  Globe,
  Cpu,
  Layers,
  Monitor,
  Code,
  ArrowDown
} from 'lucide-react';

// --- Components ---

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div className="hidden md:block">
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border-2 border-accent rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePos.x - 16,
          y: mousePos.y - 16,
          scale: isHovering ? 2.5 : isClicking ? 0.8 : 1,
          backgroundColor: isHovering ? 'rgba(191, 255, 7, 0.3)' : 'transparent',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent rounded-full pointer-events-none z-[9999]"
        animate={{
          x: mousePos.x - 3,
          y: mousePos.y - 3,
        }}
        transition={{ type: 'spring', damping: 35, stiffness: 450, mass: 0.2 }}
      />
    </div>
  );
};

const Preloader = ({ onComplete }: { onComplete: () => void, key?: string }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center"
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="relative overflow-hidden mb-8">
        <motion.h1 
          className="text-6xl md:text-9xl font-black tracking-tighter italic"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          REVOX
        </motion.h1>
      </div>
      
      <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden relative">
        <motion.div 
          className="absolute inset-y-0 left-0 bg-accent"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>
      
      <motion.div 
        className="mt-4 font-mono text-accent text-sm tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {Math.min(progress, 100)}%
      </motion.div>

      <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
        <div className="space-y-1">
          <p className="text-[10px] font-bold tracking-[0.5em] text-white/30 uppercase">Creative Portfolio</p>
          <p className="text-[10px] font-bold tracking-[0.5em] text-white/30 uppercase">© 2026 REVOX STUDIO</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold tracking-[0.5em] text-white/30 uppercase italic">Loading Experience...</p>
        </div>
      </div>
    </motion.div>
  );
};

// --- Types ---

interface Skill {
  name: string;
  percentage: number;
}

interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  image: string;
}

interface Project {
  title: string;
  category: string;
  image: string;
}

interface BlogPost {
  category: string;
  date: string;
  title: string;
  author: string;
  image: string;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#' },
    { name: 'ABOUT ME', href: '#about' },
    { name: 'PAGES', href: '#' },
    { name: 'PORTFOLIO', href: '#portfolio' },
    { name: 'BLOG', href: '#blog' },
    { name: 'CONTACT US', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-black/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          className="flex items-center gap-3 cursor-pointer"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter leading-none">REVOX</span>
            <span className="font-signature text-accent text-lg -mt-1 -ml-1">Oliver John</span>
          </div>
        </motion.div>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] font-bold tracking-[0.3em] hover:text-accent transition-colors relative group"
              whileHover={{ y: -2 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.5 }}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          ))}
        </div>

        <motion.button 
          className="hidden md:flex items-center gap-2 bg-accent text-black px-8 py-3 rounded-full font-black text-xs hover:shadow-[0_0_20px_rgba(191,255,7,0.4)] transition-all group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
        >
          HIRE ME <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </motion.button>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-black/95 border-b border-white/10 p-8 flex flex-col gap-8 overflow-hidden"
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-xl font-black tracking-tighter hover:text-accent" onClick={() => setIsOpen(false)}>
                {link.name}
              </a>
            ))}
            <button className="bg-accent text-black px-6 py-4 rounded-full font-black text-sm w-full">
              HIRE ME
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotate = useTransform(scrollY, [0, 500], [0, 15]);

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#0c0c0c]">
      {/* Background Grid Pattern with Parallax */}
      <motion.div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', 
          backgroundSize: '40px 40px',
          y: y1
        }} 
      />
      
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content: Typography */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-6 mb-12">
              <div className="flex items-center gap-3">
                <motion.div 
                  className="w-2 h-2 bg-accent rounded-full animate-pulse"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 }}
                />
                <span className="text-[9px] font-bold tracking-[0.5em] uppercase text-gray-500">
                  Based in London, UK
                </span>
              </div>
              <div className="h-[1px] w-12 bg-white/10" />
              <span className="text-[9px] font-bold tracking-[0.5em] uppercase text-accent">
                Open for collaboration
              </span>
            </div>

            <h1 className="text-[14vw] lg:text-[11vw] font-black leading-[0.8] uppercase tracking-[-0.06em] mb-16 relative">
              <motion.span 
                className="block relative z-10"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                Crafting
              </motion.span>
              <motion.span 
                className="block text-accent italic ml-[0.3em] relative z-20"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                Digital
              </motion.span>
              <motion.span 
                className="block text-stroke relative z-10 -mt-[0.1em]"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                Poetry
              </motion.span>

              {/* Signature Element */}
              <motion.div 
                className="absolute -top-12 right-0 lg:right-20 font-signature text-4xl lg:text-6xl text-accent/40 -rotate-12 pointer-events-none"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
              >
                Oliver John
              </motion.div>
            </h1>

            <motion.div 
              className="flex flex-wrap items-center gap-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.button 
                className="group relative bg-accent text-black px-12 py-7 rounded-full font-black text-xs uppercase tracking-[0.2em] overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-4">
                  Let's Talk <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                </span>
                <motion.div 
                  className="absolute inset-0 bg-white"
                  initial={{ y: "100%" }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.button>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent transition-colors duration-500">
                    <Play className="w-5 h-5 fill-current group-hover:text-accent transition-colors" />
                  </div>
                  <motion.div 
                    className="absolute inset-0 border border-accent rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-white/40">Play</span>
                  <span className="text-[11px] font-black tracking-[0.1em] uppercase">Showreel 2024</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Content: Visual Element with Parallax */}
        <div className="lg:col-span-4 relative hidden lg:block">
          <motion.div 
            className="relative z-10"
            style={{ y: y2, rotate }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          >
            <div className="aspect-[4/5] bg-white/5 rounded-[5rem] border border-white/10 overflow-hidden relative group shadow-2xl">
              <img 
                src="https://picsum.photos/seed/creative-folio/1000/1250" 
                alt="Creative Work" 
                className="w-full h-full object-cover grayscale contrast-125 opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-110 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Floating Info Card */}
              <motion.div 
                className="absolute bottom-10 left-10 right-10 p-6 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[8px] font-bold tracking-[0.3em] uppercase text-accent">Latest Project</span>
                  <ArrowUpRight className="w-4 h-4 text-white/40" />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tighter leading-none">Matrixian AI Platform</h3>
              </motion.div>
            </div>
          </motion.div>

          {/* Abstract Shapes */}
          <motion.div 
            className="absolute -top-10 -right-10 w-40 h-40 border border-accent/20 rounded-full"
            animate={{ scale: [1, 1.1, 1], rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>

      {/* Bottom Marquee with refined styling */}
      <div className="absolute bottom-0 left-0 right-0 py-12 border-t border-white/5 bg-black/40 backdrop-blur-xl overflow-hidden">
        <div className="flex gap-32 items-center animate-marquee whitespace-nowrap">
          {[
            'STRATEGY', 'DESIGN', 'DEVELOPMENT', 'MOTION', 'BRANDING', 'WEB3',
            'STRATEGY', 'DESIGN', 'DEVELOPMENT', 'MOTION', 'BRANDING', 'WEB3'
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-32">
              <span className="text-5xl font-black text-white/5 hover:text-accent transition-all duration-700 cursor-default tracking-tighter uppercase">
                {text}
              </span>
              <div className="w-2 h-2 bg-accent/20 rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-32 left-10 flex flex-col items-center gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[8px] font-bold tracking-[0.5em] uppercase opacity-20 vertical-text">Scroll to explore</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-accent to-transparent relative">
          <motion.div 
            className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent rounded-full"
            animate={{ y: [0, 80] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-24 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-accent font-black tracking-[0.5em] uppercase mb-8 text-xs">My goal is to build impactful solutions</p>
          <h2 className="text-4xl md:text-6xl font-black leading-[1.1] uppercase tracking-tighter">
            I am a <span className="text-accent italic">passionate web developer</span> with a strong focus on creating clean, modern, and user-friendly websites. skilled in front-end and back-end technologies, I love turning ideas into fully functional digital experiences.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Trusted Clients World Wide', value: '1M+' },
            { label: 'Get to know me', value: 'EXPLORE', isAccent: true },
            { label: 'Award Winning Portfolio', value: '2024' }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className={`${item.isAccent ? 'bg-accent text-black' : 'bg-white/5 border border-white/5'} p-16 rounded-[3rem] text-center transition-all cursor-pointer group`}
            >
              <h4 className={`text-6xl font-black mb-4 tracking-tighter ${item.isAccent ? 'text-black' : 'text-white'}`}>
                {item.value} {item.isAccent && <ArrowUpRight className="inline-block w-10 h-10" />}
              </h4>
              <p className={`font-black uppercase tracking-[0.2em] text-[10px] ${item.isAccent ? 'text-black/60' : 'text-gray-500'}`}>{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const TechStack = () => {
  const skills: Skill[] = [
    { name: 'TAILWIND CSS', percentage: 95 },
    { name: 'VISUAL STUDIO', percentage: 95 },
    { name: 'FLUTTER', percentage: 90 },
    { name: 'PYTHON', percentage: 99 },
    { name: 'VUE JS', percentage: 85 },
    { name: 'HTML & CSS', percentage: 99 },
    { name: 'WORDPRESS', percentage: 80 },
    { name: 'JAVASCRIPT', percentage: 95 },
  ];

  return (
    <section className="py-32 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-20">
          <motion.h2 
            className="text-6xl font-black uppercase tracking-tighter"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Tech Stack
          </motion.h2>
          <motion.div 
            className="text-right"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 font-black text-[10px] tracking-[0.4em] mb-4 uppercase">You've got a challenge?</p>
            <a href="#contact" className="text-accent font-black border-b-2 border-accent pb-2 text-xl hover:text-white hover:border-white transition-all">LET'S TALK</a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/5 p-10 rounded-[2.5rem] border border-white/5 group hover:bg-white/10 transition-all cursor-default"
            >
              <div className="flex justify-between items-start mb-10">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-accent/20 transition-all">
                   <Zap className="text-accent w-6 h-6" />
                </div>
                <span className="text-4xl font-black opacity-10 group-hover:opacity-100 transition-opacity tracking-tighter">{skill.percentage}%</span>
              </div>
              <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-6 text-gray-400 group-hover:text-white transition-colors">{skill.name}</h3>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-accent"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhatIDo = () => {
  const services: Service[] = [
    { id: '01', title: 'MOBILE API DEVELOPMENT', description: 'I OFFER A RANGE OF PROFESSIONAL SERVICES DESIGNED TO MEET YOUR BUSINESS NEEDS WITH PRECISION AND CREATIVITY.', image: 'https://picsum.photos/seed/mobile/600/400' },
    { id: '02', title: 'CMS INTEGRATION', description: 'I OFFER A RANGE OF PROFESSIONAL SERVICES DESIGNED TO MEET YOUR BUSINESS NEEDS WITH PRECISION AND CREATIVITY.', image: 'https://picsum.photos/seed/cms/600/400' },
    { id: '03', title: 'FULL-STACK DEVELOPMENT', description: 'I OFFER A RANGE OF PROFESSIONAL SERVICES DESIGNED TO MEET YOUR BUSINESS NEEDS WITH PRECISION AND CREATIVITY.', image: 'https://picsum.photos/seed/stack/600/400' },
    { id: '04', title: 'E-COMMERCE DEVELOPMENT', description: 'I OFFER A RANGE OF PROFESSIONAL SERVICES DESIGNED TO MEET YOUR BUSINESS NEEDS WITH PRECISION AND CREATIVITY.', image: 'https://picsum.photos/seed/shop/600/400' },
  ];

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-8">
          <motion.h2 
            className="text-6xl font-black uppercase tracking-tighter"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            What I Do?
          </motion.h2>
          <motion.p 
            className="max-w-xs text-gray-500 text-[10px] font-black tracking-[0.3em] uppercase leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            I OFFER A RANGE OF PROFESSIONAL SERVICES DESIGNED TO MEET YOUR BUSINESS NEEDS WITH PRECISION AND CREATIVITY.
          </motion.p>
        </div>

        <div className="space-y-6">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group p-12 rounded-[3.5rem] border transition-all duration-700 overflow-hidden cursor-pointer 
                ${hoveredIndex === index ? 'bg-accent border-accent text-black h-[320px]' : 'bg-white/5 border-white/5 text-white h-[180px]'}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex justify-between items-start h-full">
                <div className="z-10 flex gap-12 items-start">
                   <span className={`text-5xl font-black transition-colors ${hoveredIndex === index ? 'text-black/20' : 'text-accent'}`}>{service.id}</span>
                   <div className="space-y-6">
                      <h3 className="text-4xl font-black uppercase tracking-tighter">{service.title}</h3>
                      <AnimatePresence>
                        {hoveredIndex === index && (
                          <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="max-w-md text-sm font-bold opacity-80 leading-relaxed"
                          >
                            {service.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                   </div>
                </div>
                
                <div className="z-10 flex items-center gap-10">
                  <AnimatePresence>
                    {hoveredIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.8, x: 20 }}
                        className="hidden lg:block w-64 h-40 rounded-3xl overflow-hidden shadow-2xl"
                      >
                        <img src={service.image} className="w-full h-full object-cover" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <motion.div 
                    className={`w-16 h-16 rounded-full border flex items-center justify-center transition-all ${hoveredIndex === index ? 'bg-black border-black rotate-45' : 'bg-white/5 border-white/10'}`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <ArrowUpRight className={hoveredIndex === index ? 'text-white' : 'text-accent'} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WorkProcess = () => {
  const steps: ProcessStep[] = [
    { number: '01', title: 'REQUIREMENT GATHERING', description: 'I OFFER A RANGE OF PROFESSIONAL SERVICES DESIGNED TO MEET YOUR BUSINESS NEEDS WITH PRECISION AND CREATIVITY PROJECT STRUCTURE.', image: 'https://picsum.photos/seed/proc1/800/600' },
    { number: '02', title: 'PLANNING & RESEARCH', description: 'I OFFER A RANGE OF PROFESSIONAL SERVICES DESIGNED TO MEET YOUR BUSINESS NEEDS WITH PRECISION AND CREATIVITY PROJECT STRUCTURE.', image: 'https://picsum.photos/seed/proc2/800/600' },
    { number: '03', title: 'DEVELOPMENT PHASE', description: 'I OFFER A RANGE OF PROFESSIONAL SERVICES DESIGNED TO MEET YOUR BUSINESS NEEDS WITH PRECISION AND CREATIVITY PROJECT STRUCTURE.', image: 'https://picsum.photos/seed/proc3/800/600' },
    { number: '04', title: 'MAINTENANCE & SUPPORT', description: 'I OFFER A RANGE OF PROFESSIONAL SERVICES DESIGNED TO MEET YOUR BUSINESS NEEDS WITH PRECISION AND CREATIVITY PROJECT STRUCTURE.', image: 'https://picsum.photos/seed/proc4/800/600' },
  ];

  return (
    <section className="py-32 bg-[#0c0c0c] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          className="text-[10px] font-black tracking-[0.6em] uppercase text-accent mb-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Work Process
        </motion.h2>
        
        <div className="flex gap-10 overflow-x-auto pb-16 snap-x hide-scrollbar">
          {steps.map((step, i) => (
            <motion.div 
              key={step.number}
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-[85vw] md:min-w-[700px] snap-center bg-white/5 rounded-[4rem] p-16 border border-white/5 group hover:border-accent/30 transition-all cursor-default"
            >
              <div className="flex flex-col lg:flex-row gap-16 items-start lg:items-center">
                 <div className="flex-1 space-y-8">
                    <span className="text-8xl font-black text-white/5 group-hover:text-accent/10 transition-colors tracking-tighter">{step.number}</span>
                    <h3 className="text-4xl font-black uppercase leading-tight tracking-tighter">{step.title}</h3>
                    <p className="text-gray-500 text-base font-medium tracking-wide leading-relaxed">{step.description}</p>
                 </div>
                 <div className="w-full lg:w-1/2 aspect-video rounded-[2.5rem] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 shadow-2xl">
                    <img src={step.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Awards = () => {
  return (
    <section className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-20">
          <div className="w-full md:w-1/2">
            <motion.h2 
              className="text-[10px] font-black tracking-[0.6em] uppercase text-accent mb-12"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Award Winning
            </motion.h2>
            <div className="space-y-4">
              {[
                { year: '2010', title: 'RECOGNIZED FOR OUTSTANDING CREATIVITY' },
                { year: '2015', title: 'AWARDED FOR EXCELLENCE IN USER EXPERIENCE' },
                { year: '2020', title: 'HONORED FOR CUSTOMER-CENTRIC EXCELLENCE' },
                { year: '2024', title: 'CREATIVE SOLUTIONS WITH LASTING IMPACT' },
              ].map((award, i) => (
                <motion.div 
                  key={award.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-12 items-center py-10 border-b border-white/5 group hover:border-accent transition-all cursor-default"
                >
                  <span className="text-sm font-black text-gray-600 group-hover:text-accent transition-colors">{award.year}</span>
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter group-hover:text-accent transition-colors leading-tight">{award.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="w-full md:w-1/2 flex items-center justify-center relative min-h-[600px]">
            {/* Rotating Badge */}
            <motion.div 
              className="relative w-80 h-80 flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path id="circlePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="transparent" />
                  <text className="fill-accent text-[8px] font-black tracking-widest uppercase">
                    <textPath xlinkHref="#circlePath">
                      HIRE ME NOW • HIRE ME NOW • HIRE ME NOW • HIRE ME NOW •
                    </textPath>
                  </text>
                </svg>
              </motion.div>
              <motion.div 
                className="w-40 h-40 bg-accent rounded-full flex items-center justify-center text-black shadow-[0_0_50px_rgba(191,255,0,0.3)]"
                whileHover={{ scale: 1.1, rotate: 15 }}
              >
                 <Star className="w-16 h-16 fill-current" />
              </motion.div>
            </motion.div>
            
            {/* Trophy Image */}
            <motion.div 
              className="absolute bottom-0 right-0 w-72 h-96 opacity-20 pointer-events-none"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 0.2, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
               <img src="https://picsum.photos/seed/award/600/800" className="w-full h-full object-cover rounded-[3rem]" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects: Project[] = [
    { title: 'BLOGGER', category: 'APP / DEVELOPMENT', image: 'https://picsum.photos/seed/p1/1200/800' },
    { title: 'DEAK TUCK', category: 'E-COMMERCE', image: 'https://picsum.photos/seed/p2/1200/800' },
    { title: 'Z-CHAIN', category: 'APP / DEVELOPMENT', image: 'https://picsum.photos/seed/p3/1200/800' },
  ];

  return (
    <section id="portfolio" className="py-32 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-24">
          <div className="space-y-6">
             <motion.p 
               className="text-accent font-black tracking-[0.6em] uppercase text-[10px]"
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
             >
               My Featured Projects
             </motion.p>
             <motion.h2 
               className="text-9xl font-black tracking-tighter uppercase italic opacity-10"
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 0.1, x: 0 }}
               viewport={{ once: true }}
             >
               Works
             </motion.h2>
          </div>
          <motion.button 
            className="flex items-center gap-4 font-black uppercase text-xs group"
            whileHover={{ x: 10 }}
          >
            All Projects <div className="w-14 h-14 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-500"><ArrowRight className="w-5 h-5" /></div>
          </motion.button>
        </div>

        <div className="space-y-20">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-[5rem] overflow-hidden bg-white/5 border border-white/5 cursor-pointer"
            >
              <div className="grid md:grid-cols-2 items-center">
                <div className="p-20 space-y-10 order-2 md:order-1">
                   <p className="text-accent font-black tracking-[0.4em] text-[10px] uppercase">{project.category}</p>
                   <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none group-hover:text-accent transition-colors duration-500">{project.title}</h3>
                   <motion.div 
                     className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-500"
                     whileHover={{ scale: 1.1, rotate: 45 }}
                   >
                     <ArrowUpRight className="w-10 h-10" />
                   </motion.div>
                </div>
                <div className="h-[500px] md:h-full order-1 md:order-2 overflow-hidden">
                  <motion.img 
                    src={project.image} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                    whileHover={{ scale: 1.1 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-16 items-start">
          <motion.div 
            className="bg-white/5 p-16 rounded-[4rem] border border-white/10 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-8xl font-black mb-6 tracking-tighter">4.9</h4>
            <div className="flex justify-center gap-3 mb-6">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-8 h-8 fill-accent text-accent" />)}
            </div>
            <p className="text-gray-500 font-black uppercase tracking-[0.3em] text-[10px]">150+ Reviews</p>
            <div className="flex justify-center gap-8 mt-12 opacity-30 grayscale">
               <span className="font-black text-xl">Clutch</span>
               <span className="font-black text-xl">Upwork</span>
               <span className="font-black text-xl">Fiverr.</span>
            </div>
          </motion.div>

          <div className="md:col-span-2 grid md:grid-cols-2 gap-10">
            {[1,2].map(i => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white/5 p-16 rounded-[4rem] border border-white/5 space-y-10 group hover:border-accent/20 transition-all cursor-default"
              >
                <div className="flex justify-between items-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-accent text-5xl font-black">"</span>
                  </div>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-accent text-accent" />)}
                  </div>
                </div>
                <p className="text-gray-400 font-bold leading-relaxed italic uppercase text-lg tracking-tight">
                  REVOX STUDIO HAS CREATED REMARKABLE WORK FOR THE WHITING BUILDING THAT HELPED US DEFINE NOT JUST THIS INDIVIDUAL BUILDING BUT THE NEW DIRECTION IN WHICH WE ARE HEADING AS A GROUP.
                </p>
                <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                  <div className="w-16 h-16 rounded-full bg-accent/20 grayscale group-hover:grayscale-0 transition-all duration-700 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/200/200`} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h5 className="font-black uppercase text-base tracking-widest">Michael Sarah</h5>
                    <p className="text-xs text-accent font-black uppercase tracking-widest mt-1">CEO AT ROLLUPLIFE INC.</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const questions = [
    { q: "WHAT'S THE REVOX PROGRESS LIKE?", a: "I WORK WITH HTML, CSS, JAVASCRIPT, REACT, NODE.JS, AND OTHER MODERN WEB DEVELOPMENT FRAMEWORKS AND TOOLS." },
    { q: "WHAT TECHNOLOGIES DO YOU WORK WITH?", a: "React, TypeScript, Node.js, Tailwind CSS, PostgreSQL, and more." },
    { q: "HOW LONG DOES IT TAKE TO COMPLETE A PROJECT?", a: "Timeline depends on scope, typically 4-12 weeks." },
    { q: "DO YOU BUILD RESPONSIVE WEBSITES?", a: "Yes, all our websites are fully responsive and mobile-first." },
    { q: "DO YOU PROVIDE SUPPORT AFTER THE PROJECT IS COMPLETED?", a: "Absolutely, we offer maintenance and support packages." },
  ];

  return (
    <section className="py-32 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-24">
        <div>
           <motion.h2 
             className="text-6xl font-black uppercase tracking-tighter mb-16"
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
           >
             FAQ
           </motion.h2>
           <div className="space-y-2">
            {questions.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border-b border-white/5 overflow-hidden"
              >
                <button 
                  className="w-full py-10 flex justify-between items-center text-left group"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className={`text-xl font-black uppercase tracking-tight transition-colors duration-500 ${openIndex === i ? 'text-accent' : 'text-white'}`}>{item.q}</span>
                  <motion.div 
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 ${openIndex === i ? 'bg-accent border-accent' : 'border-white/10'}`}
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                  >
                    {openIndex === i ? <Minus className="text-black w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="text-gray-500 text-base font-medium tracking-wide leading-relaxed pb-10">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
           </div>
        </div>

        <motion.div 
          id="contact" 
          className="bg-white/5 p-16 rounded-[4rem] border border-white/5 relative overflow-hidden"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] rounded-full -mr-32 -mt-32"></div>
          <h3 className="text-[10px] font-black tracking-[0.6em] uppercase text-accent mb-12">Contact Form</h3>
          <form className="space-y-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <input type="text" placeholder="YOUR NAME" className="w-full bg-white/5 border border-white/10 rounded-3xl p-8 text-sm font-black uppercase tracking-widest outline-none focus:border-accent transition-all duration-500" />
              </div>
              <div className="space-y-2">
                <input type="email" placeholder="YOUR EMAIL" className="w-full bg-white/5 border border-white/10 rounded-3xl p-8 text-sm font-black uppercase tracking-widest outline-none focus:border-accent transition-all duration-500" />
              </div>
            </div>
            <textarea placeholder="ENTER YOUR MESSAGE" rows={6} className="w-full bg-white/5 border border-white/10 rounded-3xl p-8 text-sm font-black uppercase tracking-widest outline-none focus:border-accent transition-all duration-500"></textarea>
            
            <div className="space-y-6">
               <p className="text-[10px] font-black tracking-[0.4em] mb-6 opacity-30 uppercase">PROJECT BUDGET</p>
               <div className="flex flex-wrap gap-4">
                 {['$500', '$1000', '$2000', '$3000', '$5000', '+$5000'].map(budget => (
                   <motion.button 
                     key={budget} 
                     type="button" 
                     className="px-8 py-4 bg-white/5 border border-white/10 rounded-full text-xs font-black hover:bg-accent hover:text-black transition-all duration-500"
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                   >
                     {budget}
                   </motion.button>
                 ))}
               </div>
            </div>

            <motion.button 
              className="w-full bg-accent text-black py-8 rounded-[3rem] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-4 group shadow-[0_20px_40px_rgba(191,255,0,0.2)]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-500" />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Blog = () => {
  const posts: BlogPost[] = [
    { category: 'WEB DESIGN', date: 'AUG 27, 2026', title: 'UNLOCKING THE FUTURE OF BUSINESS HOW SMART INNOVATION CREATES LASTING IMPACT', author: 'PIXELONE', image: 'https://picsum.photos/seed/b1/800/600' },
    { category: 'WEB DESIGN', date: 'AUG 28, 2026', title: 'UNLOCKING THE FUTURE OF BUSINESS HOW SMART INNOVATION CREATES LASTING IMPACT', author: 'PIXELONE', image: 'https://picsum.photos/seed/b2/800/600' },
    { category: 'WEB DESIGN', date: 'AUG 29, 2026', title: 'UNLOCKING THE FUTURE OF BUSINESS HOW SMART INNOVATION CREATES LASTING IMPACT', author: 'PIXELONE', image: 'https://picsum.photos/seed/b3/800/600' },
  ];

  return (
    <section id="blog" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-24">
          <motion.h2 
            className="text-8xl font-black uppercase tracking-tighter italic opacity-10"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 0.1, x: 0 }}
            viewport={{ once: true }}
          >
            News & Blog
          </motion.h2>
          <motion.button 
            className="flex items-center gap-4 font-black uppercase text-xs group"
            whileHover={{ x: 10 }}
          >
            All Posts <div className="w-14 h-14 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-500"><ArrowRight className="w-5 h-5" /></div>
          </motion.button>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group bg-white/5 rounded-[4rem] p-10 border border-white/5 hover:border-accent/30 transition-all duration-700 cursor-pointer"
            >
               <div className="relative rounded-[3rem] overflow-hidden mb-10 h-72">
                 <motion.img 
                   src={post.image} 
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                   whileHover={{ scale: 1.1 }}
                 />
                 <div className="absolute top-6 left-6 bg-accent text-black px-6 py-2 rounded-full text-[10px] font-black tracking-widest">
                   {post.category}
                 </div>
                 <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-xl text-white px-6 py-2 rounded-full text-[10px] font-black tracking-widest">
                   {post.date}
                 </div>
               </div>
               <h3 className="text-2xl font-black uppercase tracking-tight leading-tight mb-10 group-hover:text-accent transition-colors duration-500">{post.title}</h3>
               <div className="flex justify-between items-center pt-10 border-t border-white/5">
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                     <span className="text-accent text-xs font-black">P</span>
                   </div>
                   <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">COMPOSED BY {post.author}</span>
                 </div>
                 <motion.div 
                   className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-500"
                   whileHover={{ rotate: 45 }}
                 >
                   <ArrowUpRight className="w-5 h-5" />
                 </motion.div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-32 pb-16 bg-[#0c0c0c] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-16 mb-32">
          <div className="space-y-8">
             <motion.span 
               className="text-8xl font-black tracking-tighter"
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
             >
               revox
             </motion.span>
             <p className="text-gray-500 text-[10px] font-black tracking-[0.6em] uppercase">GET STARTED A PROJECTS?</p>
             <motion.h3 
               className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none"
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
             >
               LET'S WORK <span className="text-accent italic">TOGETHER</span>
             </motion.h3>
          </div>
          <div className="flex flex-col items-center">
             <motion.div 
               className="w-32 h-32 rounded-full border border-accent flex items-center justify-center cursor-pointer hover:bg-accent transition-all duration-500 group relative"
               whileHover={{ scale: 1.1 }}
               whileTap={{ scale: 0.9 }}
             >
                <ArrowUpRight className="w-16 h-16 text-accent group-hover:text-black transition-all duration-500" />
                <motion.div 
                  className="absolute inset-0 rounded-full border border-accent"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
             </motion.div>
             <div className="mt-8 flex gap-3">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <div className="w-3 h-3 bg-accent rounded-full opacity-30"></div>
                <div className="w-3 h-3 bg-accent rounded-full opacity-10"></div>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-16 py-24 border-y border-white/5">
          <div className="space-y-8">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-600">Quick Links</h4>
            <div className="grid grid-cols-2 gap-6">
               {['HOME', 'ABOUT ME', 'SERVICES', 'PORTFOLIO', 'NEWS & BLOG', 'CONTACT US'].map(link => (
                 <motion.a 
                   key={link} 
                   href="#" 
                   className="text-xs font-black hover:text-accent transition-colors tracking-widest"
                   whileHover={{ x: 5 }}
                 >
                   {link}
                 </motion.a>
               ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-600">Contact Me</h4>
            <div className="space-y-4">
               <p className="text-2xl font-black tracking-tighter hover:text-accent transition-colors cursor-pointer">+01 1234 5678 8901</p>
               <p className="text-2xl font-black tracking-tighter hover:text-accent transition-colors cursor-pointer">HI.REVOX@GMAIL.COM</p>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-600">Location</h4>
            <p className="text-2xl font-black tracking-tighter uppercase">BASED ON HONOLULU CITY, USA</p>
          </div>

          <div className="flex flex-col items-end gap-8">
            <div className="flex gap-6">
               {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                 <motion.div 
                   key={i} 
                   className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-black transition-all duration-500 cursor-pointer"
                   whileHover={{ y: -5, scale: 1.1 }}
                 >
                   <Icon className="w-6 h-6" />
                 </motion.div>
               ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-8">
           <p className="text-[10px] font-black text-gray-600 tracking-[0.4em] uppercase">COPYRIGHT © <span className="text-white">NAMESPACEY-IT</span></p>
           <div className="flex gap-12 text-[10px] font-black text-gray-600 tracking-[0.4em] uppercase">
             {['FACEBOOK', 'TWITTER', 'LINKEDIN', 'INSTAGRAM'].map(social => (
               <motion.a 
                 key={social} 
                 href="#" 
                 className="hover:text-white transition-colors"
                 whileHover={{ y: -2 }}
               >
                 {social}
               </motion.a>
             ))}
           </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen selection:bg-accent selection:text-black">
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} key="preloader" />}
      </AnimatePresence>

      <CustomCursor />
      
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[60]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <TechStack />
        <WhatIDo />
        <WorkProcess />
        <Awards />
        <Projects />
        <Testimonials />
        <FAQ />
        <Blog />
      </main>
      
      <Footer />
      
      {/* Floating Hire Me Button */}
      <motion.div 
        className="fixed bottom-8 right-8 z-40 hidden md:block"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <button className="bg-accent text-black p-6 rounded-full font-black text-sm shadow-2xl hover:scale-110 active:scale-95 transition-transform flex items-center gap-2 group">
          HIRE ME <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  );
};

export default App;
