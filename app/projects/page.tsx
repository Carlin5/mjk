"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  MapPin, 
  Calendar, 
  ArrowUpRight,
  X,
  Hexagon,
  Diamond,
  Star,
  Filter
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

const categories = ["All", "Commercial", "Residential", "Industrial", "Infrastructure"];

const projects = [
  { id: 1, title: "Kampala Tower", category: "Commercial", location: "Kampala, Uganda", year: "2024", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80", description: "25-story luxury office complex with smart building technology", client: "Kampala Holdings", value: "$45M" },
  { id: 2, title: "Royal Residence", category: "Residential", location: "Entebbe, Uganda", year: "2024", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80", description: "Exclusive waterfront villas with private marina", client: "Elite Properties", value: "$28M" },
  { id: 3, title: "Industrial Hub", category: "Industrial", location: "Jinja, Uganda", year: "2023", image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1200&q=80", description: "State-of-the-art manufacturing facility", client: "Uganda Manufacturing Co.", value: "$62M" },
  { id: 4, title: "Metro Plaza", category: "Commercial", location: "Kampala, Uganda", year: "2023", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80", description: "Modern shopping and office complex", client: "Metro Group", value: "$38M" },
  { id: 5, title: "Green Valley Estate", category: "Residential", location: "Mukono, Uganda", year: "2023", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80", description: "Sustainable luxury housing development", client: "Green Valley Ltd", value: "$22M" },
  { id: 6, title: "Port Terminal", category: "Infrastructure", location: "Entebbe, Uganda", year: "2022", image: "https://images.unsplash.com/photo-1518005052357-e98719a9ca40?w=1200&q=80", description: "Modern cargo handling facility", client: "Uganda Ports Authority", value: "$85M" },
];

function FloatingGeometries() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ perspective: "1000px" }}>
      {[...Array(4)].map((_, i) => (
        <motion.div key={i} className="absolute" style={{ left: `${10 + i * 22}%`, top: `${10 + (i % 3) * 25}%` }} animate={{ y: [0, -35, 0], rotateY: [0, 360], rotateX: [0, 180, 0] }} transition={{ duration: 18 + i * 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}>
          <Hexagon className="text-mjk-gold/10 w-16 h-16" strokeWidth={0.5} />
        </motion.div>
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: (e.clientX / window.innerWidth - 0.5) * 20, y: (e.clientY / window.innerHeight - 0.5) * 20 });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const filteredProjects = activeCategory === "All" ? projects : projects.filter(p => p.category === activeCategory);

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}</AnimatePresence>
      <main className="relative overflow-hidden bg-slate-950">
        <Navigation />

        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-mjk-blue/10 to-slate-900" />
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `linear-gradient(rgba(201, 162, 39, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 162, 39, 0.03) 1px, transparent 1px)`, backgroundSize: '60px 60px', animation: 'gridMove 30s linear infinite' }} />
          <FloatingGeometries />
          <motion.div className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, rgba(201, 162, 39, 0.3) 0%, transparent 70%)", left: `calc(50% + ${mousePosition.x * 2}px)`, top: `calc(30% + ${mousePosition.y * 2}px)`, transform: "translate(-50%, -50%)" }} />

          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto text-center">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mb-8">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-mjk-gold/30 text-mjk-gold text-sm font-medium tracking-wider uppercase">
                  <Star className="w-4 h-4" />
                  Portfolio
                </span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }} className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60">Featured</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-mjk-gold via-yellow-200 to-mjk-gold animate-textShimmer bg-[length:200%_auto]">Projects</span>
              </motion.h1>
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-950 border-y border-white/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${activeCategory === category ? "bg-mjk-gold text-slate-950" : "bg-white/5 text-slate-300 border border-white/10 hover:border-mjk-gold/50"}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-mjk-gold/20 text-mjk-gold text-xs font-semibold border border-mjk-gold/30">{project.category}</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-mjk-gold transition-colors">{project.title}</h3>
                      <div className="flex items-center gap-4 text-slate-400 text-sm">
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {project.location}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {project.year}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {selectedProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProject(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="relative h-64">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30"><X className="w-5 h-5" /></button>
              </div>
              <div className="p-8">
                <span className="px-3 py-1 rounded-full bg-mjk-gold/20 text-mjk-gold text-xs font-semibold border border-mjk-gold/30">{selectedProject.category}</span>
                <h2 className="text-3xl font-bold text-white mt-4 mb-2">{selectedProject.title}</h2>
                <p className="text-slate-400 mb-6">{selectedProject.description}</p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div><span className="text-slate-500 text-sm">Client</span><p className="text-white font-medium">{selectedProject.client}</p></div>
                  <div><span className="text-slate-500 text-sm">Value</span><p className="text-mjk-gold font-medium">{selectedProject.value}</p></div>
                  <div><span className="text-slate-500 text-sm">Location</span><p className="text-white">{selectedProject.location}</p></div>
                  <div><span className="text-slate-500 text-sm">Year</span><p className="text-white">{selectedProject.year}</p></div>
                </div>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-mjk-gold text-slate-950 font-semibold rounded-full hover:scale-105 transition-transform">Discuss Similar Project <ArrowUpRight className="w-5 h-5" /></Link>
              </div>
            </motion.div>
          </motion.div>
        )}

        <section className="py-32 bg-gradient-to-br from-mjk-blue/20 to-slate-950">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-mjk-blue to-slate-900" />
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-96 h-96 bg-mjk-gold/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-mjk-gold/10 rounded-full blur-3xl" />
              </div>
              <div className="relative z-10 px-8 py-20 md:px-16 md:py-24 text-center">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">Have a Project?</h2>
                <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">Let&apos;s bring your vision to life with our expertise and dedication.</p>
                <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-mjk-gold text-slate-950 font-semibold rounded-full hover:scale-105 transition-transform">Start Your Project <ArrowRight className="w-5 h-5" /></Link>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
