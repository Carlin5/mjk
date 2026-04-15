"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Award,
  Users,
  Target,
  Heart,
  Building2,
  ArrowRight,
  Hexagon,
  Diamond,
  Star,
  Clock,
  Shield,
  Zap,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

const milestones = [
  { year: "2010", title: "Foundation", description: "MJK Established in Kampala" },
  { year: "2013", title: "Expansion", description: "Added Premium Cleaning Division" },
  { year: "2016", title: "Excellence", description: "ISO 9001:2015 Certified" },
  { year: "2019", title: "Milestone", description: "100th Project Completed" },
  { year: "2022", title: "Recognition", description: "Top Construction Co. Uganda" },
  { year: "2024", title: "Dominance", description: "Nationwide Operations" },
];

const values = [
  { icon: Shield, title: "Integrity", desc: "Unwavering ethical standards" },
  { icon: Target, title: "Excellence", desc: "Precision in every detail" },
  { icon: Heart, title: "Passion", desc: "Love for what we create" },
  { icon: Zap, title: "Innovation", desc: "Pioneering new solutions" },
];

const team = [
  {
    name: "Dr. Michael Kato",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    bio: "25+ years in civil engineering",
  },
  {
    name: "Sarah Namboole",
    role: "Chief Architect",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    bio: "Award-winning designer",
  },
  {
    name: "David Okello",
    role: "Operations Director",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "Project management expert",
  },
  {
    name: "Grace Auma",
    role: "Head of Cleaning Services",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bio: "Sanitation & hygiene specialist",
  },
];

function FloatingGeometries() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ perspective: "1000px" }}>
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${15 + i * 25}%`, top: `${10 + (i % 3) * 30}%` }}
          animate={{ y: [0, -40, 0], rotateY: [0, 360], rotateX: [0, 180, 0] }}
          transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
        >
          <Hexagon className="text-mjk-gold/10 w-20 h-20" strokeWidth={0.5} />
        </motion.div>
      ))}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`diamond-${i}`}
          className="absolute"
          style={{ right: `${10 + i * 20}%`, bottom: `${20 + (i % 2) * 25}%` }}
          animate={{ y: [0, -25, 0], rotate: [0, 180, 360], scale: [1, 1.3, 1] }}
          transition={{ duration: 15 + i * 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
        >
          <Diamond className="text-mjk-blue/10 w-16 h-16" strokeWidth={0.5} />
        </motion.div>
      ))}
    </div>
  );
}

export default function AboutPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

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
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <main className="relative overflow-hidden bg-slate-950">
        <Navigation />

        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-32">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-mjk-blue/10 to-slate-900" />
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `linear-gradient(rgba(201, 162, 39, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 162, 39, 0.03) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            animation: 'gridMove 30s linear infinite',
          }} />
          <FloatingGeometries />

          <motion.div
            className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(201, 162, 39, 0.3) 0%, transparent 70%)",
              left: `calc(50% + ${mousePosition.x * 2}px)`,
              top: `calc(30% + ${mousePosition.y * 2}px)`,
              transform: "translate(-50%, -50%)",
            }}
          />

          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto text-center">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mb-8">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-mjk-gold/30 text-mjk-gold text-sm font-medium tracking-wider uppercase">
                  <Star className="w-4 h-4" />
                  Our Story
                </span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }} className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60">Building</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-mjk-gold via-yellow-200 to-mjk-gold animate-textShimmer bg-[length:200%_auto]">Excellence</span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                For over a decade, MJK Associated Consultants Ltd has been at the forefront of construction excellence in Uganda, transforming visions into architectural masterpieces.
              </motion.p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-950 border-y border-white/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "14+", label: "Years Experience", icon: Clock },
                { number: "500+", label: "Projects Done", icon: Building2 },
                { number: "200+", label: "Team Members", icon: Users },
                { number: "50+", label: "Awards Won", icon: Award },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-mjk-gold/10 border border-mjk-gold/20 mb-4 group-hover:scale-110 transition-transform">
                    <stat.icon className="w-7 h-7 text-mjk-gold" />
                  </div>
                  <div className="text-4xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-slate-500 text-sm uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <span className="text-mjk-gold text-sm font-semibold tracking-widest uppercase mb-4 block">Our Purpose</span>
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Mission & Vision</h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-6">
                  To be Uganda&apos;s most trusted construction and consulting partner, delivering projects that exceed expectations and stand the test of time.
                </p>
                <p className="text-slate-400 text-lg leading-relaxed">
                  We envision a Uganda where world-class infrastructure is accessible to all, built on the foundation of integrity, innovation, and excellence.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <motion.div key={value.title} whileHover={{ y: -10, scale: 1.02 }} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-mjk-gold/30 transition-all">
                    <value.icon className="w-10 h-10 text-mjk-gold mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-slate-400 text-sm">{value.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-32 bg-gradient-to-b from-slate-950 to-slate-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
              <span className="text-mjk-gold text-sm font-semibold tracking-widest uppercase mb-4 block">Our Journey</span>
              <h2 className="text-5xl sm:text-6xl font-bold text-white">Timeline of Success</h2>
            </motion.div>

            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-mjk-gold/50 via-mjk-gold to-mjk-gold/50" />
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center mb-16 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-mjk-gold/30 transition-all group">
                      <span className="text-mjk-gold text-3xl font-bold">{milestone.year}</span>
                      <h3 className="text-xl font-bold text-white mt-2 mb-1">{milestone.title}</h3>
                      <p className="text-slate-400 text-sm">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-mjk-gold border-4 border-slate-950 shadow-lg shadow-mjk-gold/50" />
                  <div className="w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 relative">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-mjk-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-mjk-blue/5 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
              <span className="text-mjk-gold text-sm font-semibold tracking-widest uppercase mb-4 block">Leadership</span>
              <h2 className="text-5xl sm:text-6xl font-bold text-white">Meet The Team</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <div className="relative rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                    <div className="aspect-[3/4] overflow-hidden">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                      <p className="text-mjk-gold text-sm mb-2">{member.role}</p>
                      <p className="text-slate-400 text-xs">{member.bio}</p>
                    </div>
                    <div className="absolute inset-0 border-2 border-mjk-gold/0 group-hover:border-mjk-gold/50 rounded-2xl transition-all duration-300" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 bg-gradient-to-br from-mjk-blue/20 to-slate-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-mjk-blue to-slate-900" />
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-96 h-96 bg-mjk-gold/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-mjk-gold/10 rounded-full blur-3xl" />
              </div>
              <div className="relative z-10 px-8 py-20 md:px-16 md:py-24 text-center">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">Join Our Journey</h2>
                <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
                  Be part of Uganda&apos;s construction revolution. Let&apos;s create something extraordinary together.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-mjk-gold text-slate-950 font-semibold rounded-full hover:scale-105 transition-transform">
                  Work With Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
