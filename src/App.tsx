/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useInView, AnimatePresence } from 'framer-motion';
import { 
  Instagram, 
  Sparkles, 
  BarChart3, 
  Mail, 
  Phone, 
  ArrowRight, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// --- Custom Cursor Component ---
const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'INPUT' || 
        target.tagName === 'SELECT' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseEnter);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-3 h-3 bg-[#00D4FF] rounded-full pointer-events-none z-[10000] hidden md:block mix-blend-difference"
      animate={{
        x: mousePosition.x - 6,
        y: mousePosition.y - 6,
        scale: isHovered ? 4 : 1,
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
    />
  );
};

// --- Navbar Component ---
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'PORTFOLIO', href: '#work' },
    { name: 'SERVICES', href: '#services' },
    { name: 'START A PROJECT', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-10 flex justify-between items-center">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="w-8 h-8 border border-white flex items-center justify-center">
            <span className="text-white font-black text-[10px]">CC</span>
          </div>
          <span className="font-black tracking-tighter text-xl">COCREATE MEDIA</span>
        </div>

        <div className="hidden md:flex space-x-12 text-[10px] font-bold tracking-[0.25em] text-zinc-500">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a 
            href="#contact" 
            className="px-6 py-2.5 bg-[#00D4FF] text-black text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all"
          >
            Book a Call
          </a>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-950 border-b border-zinc-900 overflow-hidden"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-xs font-black tracking-widest text-zinc-500 hover:text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact"
                className="w-full py-4 bg-[#00D4FF] text-black text-center text-xs font-black uppercase tracking-widest"
                onClick={() => setIsMenuOpen(false)}
              >
                Book a Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Hero Section ---
const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#050505]/70 z-10" />
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover grayscale opacity-40 scale-105"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-glitchy-urban-video-with-neon-lights-34555-large.mp4" type="video/mp4" />
        </video>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 text-center px-6"
      >
        <h1 className="text-[14vw] md:text-[11vw] font-black tracking-tighter leading-[0.8] mb-10 uppercase">
          TURN BRANDS <br /> INTO <span className="text-[#00D4FF] font-light italic lowercase tracking-tight">culture.</span>
        </h1>
        <p className="max-w-xl mx-auto text-zinc-400 text-lg md:text-xl mb-14 font-medium tracking-tight">
          Digital architects for Silver Haus, Bluebird Arts, and the next generation of viral disruptors.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <a href="#work" className="group px-12 py-5 bg-white text-black font-black tracking-widest text-[10px] uppercase flex items-center gap-3 hover:bg-[#00D4FF] transition-all duration-300">
            View Work <ArrowRight size={14} />
          </a>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-10 flex flex-col gap-2"
      >
        <span className="text-[8px] tracking-[0.5em] uppercase text-zinc-600 font-black">CoCreate Media</span>
        <div className="w-24 h-[1px] bg-zinc-800" />
      </motion.div>
    </section>
  );
};

// --- Marquee Component ---
const BrandMarquee = () => {
  const brands = [
    "SILVER HAUS", "BLUEBIRD ARTS", "COCREATE MEDIA", "CONTENT SYSTEMS",
    "SILVER HAUS", "BLUEBIRD ARTS", "COCREATE MEDIA", "CONTENT SYSTEMS"
  ];

  return (
    <div className="bg-zinc-950 border-y border-white/5 py-8 overflow-hidden flex whitespace-nowrap">
      <div className="animate-marquee flex items-center">
        {brands.map((brand, i) => (
          <div key={i} className="flex items-center">
            <span className="mx-12 text-3xl font-black text-zinc-900 italic tracking-tighter">
              {brand}
            </span>
          </div>
        ))}
        {brands.map((brand, i) => (
          <div key={`dup-${i}`} className="flex items-center">
            <span className="mx-12 text-3xl font-black text-zinc-900 italic tracking-tighter">
              {brand}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Case Study Component ---
const CaseStudy = ({ 
  title, 
  year,
  category,
  image, 
  description, 
  link, 
  delay = 0 
}: { 
  title: string; 
  year: string;
  category: string;
  image: string; 
  description: string; 
  link: string;
  delay?: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      className="group"
    >
      <div className="flex justify-between items-end mb-6">
        <h3 className="text-3xl font-black tracking-tighter uppercase">{title}</h3>
        <span className="text-[9px] text-zinc-600 uppercase tracking-[0.3em] font-bold">
          {category} / {year}
        </span>
      </div>
      <div className="relative h-[450px] overflow-hidden border border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/20 to-zinc-900/20 z-10" />
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white text-black font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-[#00D4FF] transition-colors"
          >
            VIEW CASE <ChevronRight size={14} />
          </a>
        </div>
      </div>
      <div className="mt-8">
        <p className="text-zinc-500 text-sm leading-relaxed max-w-sm font-medium tracking-tight">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

// --- Services Section ---
const Services = () => {
  const services = [
    {
      icon: <Instagram className="w-10 h-10" />,
      title: "Short-Form Content",
      desc: "Highly edited Reels & TikToks designed to capture attention in the first 0.5 seconds."
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "Luxury Branding",
      desc: "Visual identities that make brands like Silver Haus feel like high-end editorial magazines."
    },
    {
      icon: <BarChart3 className="w-10 h-10" />,
      title: "Paid Performance",
      desc: "Meta and TikTok ads that don't just get views, but drive actual revenue scaling."
    }
  ];

  return (
    <section id="services" className="py-40 bg-[#080808] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-10">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] font-black tracking-[1em] text-center mb-32 text-zinc-600 uppercase"
        >
          Our Arsenal
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-0 border border-white/5">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-16 hover:bg-white/[0.02] transition-all duration-700 group relative ${
                i !== services.length - 1 ? 'md:border-r border-white/5' : ''
              } ${i > 0 ? 'border-t md:border-t-0 border-white/5' : ''}`}
            >
              <div className="text-[#00D4FF] mb-12 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">{s.icon}</div>
              <h4 className="text-3xl font-black mb-8 tracking-tighter uppercase">{s.title}</h4>
              <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors font-medium">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Contact Section ---
const Contact = () => {
  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center cta-gradient overflow-hidden py-32 px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00D4FF] opacity-[0.05] blur-[150px]" />

      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-7xl md:text-[100px] font-black tracking-tighter mb-10 leading-[0.85]">
            READY <br /> TO CO-<br /><span className="text-[#00D4FF]">CREATE?</span>
          </h2>
          <p className="text-zinc-400 text-xl mb-12 leading-relaxed font-light max-w-md">
            We only take on 2 new brands per month to ensure premium quality. Secure your spot in the culture.
          </p>
          <div className="space-y-8">
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-[#00D4FF] group-hover:bg-[#00D4FF]/5 transition-all duration-500">
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-xl font-bold tracking-tight">hello@cocreatemedia.pk</span>
            </div>
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-[#25D366] group-hover:bg-[#25D366]/5 transition-all duration-500">
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-xl font-bold tracking-tight">+92 XXX XXXXXXX</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-zinc-900/40 p-10 md:p-16 border border-zinc-800/50 backdrop-blur-2xl"
        >
          <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-zinc-600 mb-2 font-black">Brand Name</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-zinc-800 py-4 outline-none focus:border-[#00D4FF] transition-all text-2xl font-light tracking-tight"
                placeholder="Ex. Silver Haus"
              />
            </div>
            <div className="relative">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-zinc-600 mb-2 font-black">Instagram Handle</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-zinc-800 py-4 outline-none focus:border-[#00D4FF] transition-all text-2xl font-light tracking-tight"
                placeholder="@yourbrand"
              />
            </div>
            <div className="relative">
              <label className="block text-[10px] uppercase tracking-[0.3em] text-zinc-600 mb-2 font-black">Core Objective</label>
              <select className="w-full bg-transparent border-b border-zinc-800 py-4 outline-none focus:border-[#00D4FF] transition-all text-2xl font-light tracking-tight appearance-none cursor-pointer">
                <option className="bg-zinc-950">Viral Content Creation</option>
                <option className="bg-zinc-950">Full Brand Identity Refresh</option>
                <option className="bg-zinc-950">Revenue Scaling & Ads</option>
              </select>
            </div>
            <button className="w-full py-6 bg-[#00D4FF] text-black font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-95 transition-all text-sm mt-12 shadow-[0_0_40px_rgba(0,212,255,0.2)]">
              Send Brief
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

// --- Footer Section ---
const Footer = () => {
  return (
    <footer className="py-16 px-6 border-t border-zinc-950 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border border-zinc-800 flex items-center justify-center rotate-45">
              <span className="text-white font-black text-[8px] -rotate-45">CC</span>
            </div>
            <span className="font-extrabold tracking-tighter text-lg">COCREATE MEDIA</span>
          </div>
          <p className="text-[9px] text-zinc-600 tracking-[0.3em] uppercase">© 2024 • Pakistan • Globally Minded</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-10">
          <a href="https://www.instagram.com/silvere_haus" className="text-zinc-600 hover:text-[#00D4FF] transition text-[10px] tracking-widest font-bold uppercase underline decoration-zinc-800 underline-offset-8">SILVER HAUS</a>
          <a href="https://www.instagram.com/bluebirdartstagram" className="text-zinc-600 hover:text-[#00D4FF] transition text-[10px] tracking-widest font-bold uppercase underline decoration-zinc-800 underline-offset-8">BLUEBIRD ARTS</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      <div className="grain" />
      <CustomCursor />
      <Navbar />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#00D4FF] origin-left z-[100]" 
        style={{ scaleX }} 
      />

      <Hero />
      <BrandMarquee />

      <section id="work" className="py-32 px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="flex flex-col gap-4">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-[1px] bg-[#00D4FF]" />
                <span className="text-[#00D4FF] text-[10px] font-black tracking-[0.4em] uppercase">The Portfolio</span>
              </motion.div>
              <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-none">SELECTED <br /> CASES</h2>
            </div>
            <p className="text-zinc-500 uppercase tracking-[0.2em] text-[10px] font-black max-w-[200px] text-right">
              Digital Architects for the next generation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-20 md:gap-x-12">
            <CaseStudy 
              title="SILVER HAUS"
              category="Luxury Branding"
              year="2024"
              image="https://images.unsplash.com/photo-1611085583191-a3b1a1a27d81?auto=format&fit=crop&q=80"
              description="Elevating the digital footprint of Silver Haus through cinematic product showcases and premium feed curation."
              link="https://www.instagram.com/silvere_haus"
            />
            <CaseStudy 
              title="BLUEBIRD ARTS"
              category="Editorial Art"
              year="2024"
              image="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80"
              description="A synthesis of art and algorithm. We built a visual language that speaks to the modern art collector."
              link="https://www.instagram.com/bluebirdartstagram"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      <Services />

      <section id="contact" className="relative min-h-screen flex items-center justify-center cta-gradient overflow-hidden py-32 px-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00D4FF] opacity-[0.03] blur-[150px]" />

        <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-8xl md:text-[120px] font-black tracking-tighter mb-12 leading-[0.8] uppercase">
              READY TO <br /><span className="text-[#00D4FF] font-light italic lowercase">co-create?</span>
            </h2>
            <p className="text-zinc-500 text-xl mb-16 leading-relaxed font-medium tracking-tight max-w-md">
              We only take on 2 new brands per month to ensure premium quality. Secure your spot in the culture.
            </p>
            <div className="space-y-10">
              <div className="flex border-b border-white/5 pb-8 justify-between items-center group cursor-pointer">
                <span className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase">Email</span>
                <span className="text-xl font-bold tracking-tighter group-hover:text-[#00D4FF] transition-colors">hello@cocreatemedia.pk</span>
              </div>
              <div className="flex border-b border-white/5 pb-8 justify-between items-center group cursor-pointer">
                <span className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase">WhatsApp</span>
                <span className="text-xl font-bold tracking-tighter group-hover:text-[#25D366] transition-colors">+92 XXX XXXXXXX</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-950 p-12 md:p-20 border border-white/5 relative"
          >
             <div className="absolute top-0 left-0 w-12 h-[1px] bg-white" />
             <div className="absolute top-0 left-0 w-[1px] h-12 bg-white" />
             
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-[0.4em] text-[#00D4FF] font-black">Brand Name</label>
                <input type="text" className="cta-input text-2xl font-black italic tracking-tighter placeholder:text-zinc-800" placeholder="Your Legacy..." />
              </div>
              <div className="flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-[0.4em] text-[#00D4FF] font-black">Instagram</label>
                <input type="text" className="cta-input text-2xl font-black italic tracking-tighter placeholder:text-zinc-800" placeholder="@handle" />
              </div>
              <div className="flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-[0.4em] text-[#00D4FF] font-black">Goal</label>
                <select className="cta-input text-2xl font-black italic tracking-tighter appearance-none cursor-pointer">
                  <option className="bg-zinc-950">Viral Content</option>
                  <option className="bg-zinc-950">Brand Refresh</option>
                  <option className="bg-zinc-950">Scaling</option>
                </select>
              </div>
              <button className="w-full py-8 bg-white text-black font-black uppercase tracking-[0.3em] hover:bg-[#00D4FF] active:scale-95 transition-all text-[10px] mt-12">
                SUBMIT BRIEF
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <footer className="py-20 px-10 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border border-zinc-800 flex items-center justify-center">
                <span className="text-white font-black text-[8px]">CC</span>
              </div>
              <span className="font-black tracking-tighter text-sm uppercase">COCREATE MEDIA</span>
            </div>
            <p className="text-[8px] text-zinc-700 tracking-[0.5em] uppercase hidden md:block">Built for viral scale</p>
          </div>
          
          <div className="flex gap-12 text-[8px] font-black tracking-[0.5em] text-zinc-600 uppercase">
            <span className="hover:text-white cursor-pointer transition-colors">Instagram</span>
            <span className="hover:text-white cursor-pointer transition-colors">Twitter</span>
            <span className="hover:text-white cursor-pointer transition-colors">Behance</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
