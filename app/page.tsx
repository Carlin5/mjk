"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Building2, 
  Sparkles, 
  HardHat, 
  Users, 
  Award, 
  Clock,
  CheckCircle,
  ChevronRight,
  Star,
  Play,
  ArrowUpRight,
  Quote,
  Hexagon,
  Box,
  Diamond,
  Triangle,
  Circle
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

// Stats with animated counters
const stats = [
  { number: 14, suffix: "+", label: "Years Experience", icon: Clock },
  { number: 500, suffix: "+", label: "Projects Completed", icon: Building2 },
  { number: 200, suffix: "+", label: "Happy Clients", icon: Users },
  { number: 50, suffix: "+", label: "Expert Team", icon: HardHat },
];

const services = [
  {
    title: "Construction",
    subtitle: "Excellence",
    description: "Premium construction solutions with cutting-edge technology and unmatched craftsmanship.",
    icon: Building2,
    color: "#1e3a5f",
    href: "/services",
    features: ["Commercial", "Residential", "Industrial"],
  },
  {
    title: "Cleaning",
    subtitle: "Services",
    description: "Immaculate cleaning solutions using eco-friendly products and advanced techniques.",
    icon: Sparkles,
    color: "#c9a227",
    href: "/services",
    features: ["Deep Clean", "Office", "Industrial"],
  },
  {
    title: "Consulting",
    subtitle: "Expertise",
    description: "Strategic architectural consulting bringing visionary designs to reality.",
    icon: HardHat,
    color: "#8b4513",
    href: "/services",
    features: ["Design", "Planning", "Management"],
  },
];

const projects = [
  {
    title: "Kampala Tower",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    description: "25-story luxury office complex",
    year: "2024",
  },
  {
    title: "The Royal Residence",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    description: "Exclusive waterfront villas",
    year: "2024",
  },
  {
    title: "Industrial Hub",
    category: "Industrial",
    image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1200&q=80",
    description: "State-of-the-art manufacturing",
    year: "2023",
  },
];

const testimonials = [
  {
    name: "James Mukasa",
    role: "CEO, Kampala Holdings",
    content: "MJK transformed our vision into architectural brilliance. The attention to detail is unparalleled.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    name: "Sarah Namboole",
    role: "Director, Elite Properties",
    content: "Working with MJK was a revelation. Their commitment to excellence sets them apart.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "Dr. Michael Opio",
    role: "Founder, TechVentures",
    content: "The team delivered beyond expectations. A truly world-class construction partner.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
];

// Animated counter component
function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const end = target;
          const duration = 2000;
          const increment = end / (duration / 16);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  
  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

// 3D Floating Geometric Elements
function FloatingGeometries() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ perspective: "1000px" }}>
      {/* Floating Hexagons */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`hex-${i}`}
          className="absolute"
          style={{
            left: `${10 + i * 20}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -50, 0],
            rotateY: [0, 360],
            rotateX: [0, 180, 0],
            z: [0, 100, 0],
          }}
          transition={{
            duration: 15 + i * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          <Hexagon 
            className="text-mjk-gold/10 w-16 h-16" 
            strokeWidth={0.5}
          />
        </motion.div>
      ))}

      {/* Floating Diamonds */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`diamond-${i}`}
          className="absolute"
          style={{
            right: `${5 + i * 15}%`,
            bottom: `${15 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.7,
          }}
        >
          <Diamond 
            className="text-mjk-blue/10 w-12 h-12" 
            strokeWidth={0.5}
          />
        </motion.div>
      ))}

      {/* 3D Cube */}
      <motion.div
        className="absolute top-1/4 right-1/4"
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <Box className="text-mjk-gold/20 w-20 h-20" strokeWidth={0.5} />
      </motion.div>

      {/* Floating Circles with Glow */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`circle-${i}`}
          className="absolute rounded-full border border-mjk-gold/20"
          style={{
            width: `${100 + i * 80}px`,
            height: `${100 + i * 80}px`,
            left: "50%",
            top: "50%",
            marginLeft: `-${(100 + i * 80) / 2}px`,
            marginTop: `-${(100 + i * 80) / 2}px`,
            boxShadow: "0 0 60px rgba(201, 162, 39, 0.1)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 360],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10 + i * 5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  // Mouse tracking for 3D effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <main className="relative overflow-hidden bg-slate-950">
        <Navigation />

        {/* Hero Section - Luxurious Design */}
        <section 
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
          {/* Dynamic Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-mjk-blue/20 to-slate-900" />
          
          {/* Animated Grid */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(rgba(201, 162, 39, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(201, 162, 39, 0.05) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
              animation: 'gridMove 30s linear infinite',
            }}
          />

          {/* Floating Geometries */}
          <FloatingGeometries />

          {/* Spotlight Effect */}
          <motion.div
            className="absolute w-[800px] h-[800px] rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(201, 162, 39, 0.3) 0%, transparent 70%)",
              left: `calc(50% + ${mousePosition.x * 2}px)`,
              top: `calc(50% + ${mousePosition.y * 2}px)`,
              transform: "translate(-50%, -50%)",
              transition: "left 0.3s ease-out, top 0.3s ease-out",
            }}
          />

          {/* Hero Content */}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-32">
            <div className="max-w-6xl mx-auto">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex justify-center mb-8"
              >
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-mjk-gold/30">
                  <span className="w-2 h-2 rounded-full bg-mjk-gold animate-pulse" />
                  <span className="text-mjk-gold text-sm font-medium tracking-wider uppercase">
                    Excellence Since 2010
                  </span>
                </div>
              </motion.div>

              {/* Main Title with 3D Effect */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="text-center mb-8"
                style={{
                  transform: `rotateX(${-mousePosition.y * 0.5}deg) rotateY(${mousePosition.x * 0.5}deg)`,
                  transformStyle: "preserve-3d",
                  transition: "transform 0.1s ease-out",
                }}
              >
                <h1 className="text-6xl sm:text-7xl lg:text-9xl font-bold tracking-tight">
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60">
                    Building
                  </span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-mjk-gold via-yellow-200 to-mjk-gold animate-textShimmer bg-[length:200%_auto]">
                    Tomorrow
                  </span>
                </h1>
              </motion.div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl sm:text-2xl text-slate-400 text-center max-w-3xl mx-auto mb-12 leading-relaxed"
              >
                Where visionary architecture meets uncompromising quality. 
                We craft spaces that define the future of Uganda.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6"
              >
                <Link
                  href="/projects"
                  className="group relative px-8 py-4 bg-mjk-gold text-slate-950 font-semibold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-mjk-gold/30"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Projects
                    <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Link>
                
                <Link
                  href="/contact"
                  className="group px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  Start Your Project
                </Link>
              </motion.div>

              {/* Stats Row */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
              >
                {stats.map((stat, index) => (
                  <div 
                    key={stat.label}
                    className="text-center group cursor-default"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 mb-4 group-hover:border-mjk-gold/50 group-hover:bg-mjk-gold/10 transition-all">
                      <stat.icon className="w-8 h-8 text-mjk-gold" />
                    </div>
                    <div className="text-4xl sm:text-5xl font-bold text-white mb-1">
                      <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                    </div>
                    <div className="text-slate-400 text-sm uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-slate-500"
            >
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <div className="w-px h-12 bg-gradient-to-b from-mjk-gold to-transparent" />
            </motion.div>
          </motion.div>
        </section>

        {/* Services Section - 3D Cards */}
        <section className="relative py-32 bg-slate-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
            >
              <span className="text-mjk-gold text-sm font-semibold tracking-widest uppercase mb-4 block">
                Our Expertise
              </span>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
                Services
              </h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Comprehensive solutions tailored to elevate your vision
              </p>
            </motion.div>

            {/* 3D Service Cards */}
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 50, rotateX: 15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ 
                    y: -20,
                    rotateY: 5,
                    transition: { duration: 0.3 }
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="group relative"
                >
                  <Link href={service.href} className="block">
                    <div className="relative h-full p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm overflow-hidden transition-all group-hover:border-mjk-gold/30 group-hover:shadow-2xl group-hover:shadow-mjk-gold/10">
                      {/* Card Glow */}
                      <div 
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `radial-gradient(circle at 50% 0%, ${service.color}20, transparent 70%)`,
                        }}
                      />

                      {/* Icon */}
                      <div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6"
                        style={{ backgroundColor: `${service.color}20` }}
                      >
                        <service.icon className="w-8 h-8" style={{ color: service.color }} />
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {service.title}
                      </h3>
                      <span className="text-mjk-gold text-sm font-medium uppercase tracking-wider">
                        {service.subtitle}
                      </span>

                      {/* Description */}
                      <p className="mt-4 text-slate-400 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Features */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.features.map((feature) => (
                          <span 
                            key={feature}
                            className="px-3 py-1 rounded-full text-xs bg-white/5 text-slate-300 border border-white/10"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      {/* Arrow */}
                      <div className="mt-8 flex items-center gap-2 text-mjk-gold font-medium">
                        <span>Learn More</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Projects - Immersive Gallery */}
        <section className="relative py-32 bg-gradient-to-b from-slate-950 to-slate-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
            >
              <div>
                <span className="text-mjk-gold text-sm font-semibold tracking-widest uppercase mb-4 block">
                  Portfolio
                </span>
                <h2 className="text-5xl sm:text-6xl font-bold text-white">
                  Featured Projects
                </h2>
              </div>
              <Link 
                href="/projects"
                className="mt-6 md:mt-0 inline-flex items-center gap-2 text-mjk-gold hover:text-white transition-colors group"
              >
                View All Projects
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </Link>
            </motion.div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 50, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="group relative rounded-2xl overflow-hidden"
                >
                  <Link href="/projects" className="block">
                    {/* Image */}
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-mjk-gold/20 text-mjk-gold border border-mjk-gold/30">
                          {project.category}
                        </span>
                        <span className="text-slate-400 text-sm">{project.year}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-mjk-gold transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-300 text-sm">
                        {project.description}
                      </p>
                    </div>

                    {/* Hover Arrow */}
                    <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials - Floating Cards */}
        <section className="relative py-32 bg-slate-950 overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-mjk-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-mjk-blue/5 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <span className="text-mjk-gold text-sm font-semibold tracking-widest uppercase mb-4 block">
                Testimonials
              </span>
              <h2 className="text-5xl sm:text-6xl font-bold text-white">
                Client Experiences
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ 
                    y: -10,
                    transition: { duration: 0.3 }
                  }}
                  className="relative"
                >
                  <div className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-sm">
                    {/* Quote Icon */}
                    <Quote className="w-10 h-10 text-mjk-gold/30 mb-6" />

                    {/* Content */}
                    <p className="text-slate-300 leading-relaxed mb-8">
                      "{testimonial.content}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-mjk-gold/30"
                      />
                      <div>
                        <div className="font-semibold text-white">{testimonial.name}</div>
                        <div className="text-slate-400 text-sm">{testimonial.role}</div>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="mt-4 flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-mjk-gold text-mjk-gold" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-32 bg-gradient-to-br from-mjk-blue/20 to-slate-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden"
            >
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-mjk-blue to-slate-900" />
              
              {/* Decorative Elements */}
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-96 h-96 bg-mjk-gold/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-mjk-gold/10 rounded-full blur-3xl" />
              </div>

              {/* Content */}
              <div className="relative z-10 px-8 py-20 md:px-16 md:py-24 text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
                >
                  Ready to Build
                  <span className="block text-mjk-gold">Something Extraordinary?</span>
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-slate-300 text-lg max-w-2xl mx-auto mb-10"
                >
                  Let's collaborate to bring your vision to life with world-class construction and consulting services.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                  <Link
                    href="/contact"
                    className="group px-8 py-4 bg-mjk-gold text-slate-950 font-semibold rounded-full hover:scale-105 transition-transform flex items-center gap-2"
                  >
                    Start Your Project
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href="tel:+256701234567"
                    className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
                  >
                    Call Us Now
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
