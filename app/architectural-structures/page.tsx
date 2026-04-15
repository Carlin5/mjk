"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Ruler, 
  PenTool, 
  Building2,
  Home,
  Briefcase,
  CheckCircle,
  X,
  Maximize2,
  Eye
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const designs = [
  {
    id: 1,
    title: "Modern Villa Design",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "A contemporary 4-bedroom villa with open-plan living, featuring sustainable design elements and smart home integration.",
    specs: [
      "4 Bedrooms, 4 Bathrooms",
      "450 sqm Floor Area",
      "Swimming Pool & Garden",
      "Solar Power System",
      "Smart Home Features"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6b3?w=800&q=80",
    ]
  },
  {
    id: 2,
    title: "Corporate Office Complex",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "A 10-story modern office building designed for productivity and collaboration with green building certification.",
    specs: [
      "10 Floors, 15,000 sqm",
      "LEED Gold Certified",
      "Rooftop Garden",
      "Underground Parking",
      "Conference Facilities"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    ]
  },
  {
    id: 3,
    title: "Eco-Resort Design",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    description: "Sustainable resort architecture blending with nature, featuring local materials and renewable energy systems.",
    specs: [
      "30 Guest Cottages",
      "Restaurant & Spa",
      "Rainwater Harvesting",
      "Solar Farm",
      "Natural Landscaping"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    ]
  },
  {
    id: 4,
    title: "Mixed-Use Development",
    category: "Urban",
    image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800&q=80",
    description: "Integrated urban development combining retail, residential, and office spaces in a walkable community.",
    specs: [
      "5 Residential Towers",
      "Retail & Dining",
      "Office Spaces",
      "Public Plaza",
      "Parking Complex"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800&q=80",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
    ]
  },
  {
    id: 5,
    title: "Industrial Warehouse",
    category: "Industrial",
    image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80",
    description: "High-efficiency warehouse facility with automated systems and sustainable design for logistics operations.",
    specs: [
      "50,000 sqm Floor Space",
      "Automated Storage",
      "Solar Roof Array",
      "Loading Docks",
      "Office Annex"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
    ]
  },
  {
    id: 6,
    title: "Educational Campus",
    category: "Institutional",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    description: "Modern educational facility designed for interactive learning with flexible spaces and technology integration.",
    specs: [
      "40 Classrooms",
      "Science & Computer Labs",
      "Library & Auditorium",
      "Sports Facilities",
      "Dining Hall"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
    ]
  },
];

const categories = ["All", "Residential", "Commercial", "Industrial", "Hospitality", "Urban", "Institutional"];

const services = [
  {
    icon: PenTool,
    title: "Architectural Design",
    description: "Creative and functional architectural solutions tailored to your vision and requirements.",
  },
  {
    icon: Ruler,
    title: "Structural Engineering",
    description: "Robust structural designs ensuring safety, stability, and longevity of buildings.",
  },
  {
    icon: Building2,
    title: "3D Visualization",
    description: "Photorealistic 3D renderings and walkthroughs to visualize projects before construction.",
  },
  {
    icon: Briefcase,
    title: "Project Management",
    description: "End-to-end project oversight from design through construction completion.",
  },
];

function ScrollReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function ArchitecturalStructuresPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedDesign, setSelectedDesign] = useState<typeof designs[0] | null>(null);

  const filteredDesigns = activeCategory === "All" 
    ? designs 
    : designs.filter(d => d.category === activeCategory);

  return (
    <main className="relative overflow-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-mjk-blue pt-32">
        <div className="absolute inset-0 opacity-20">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80')`,
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-mjk-blue/95 to-mjk-brown/90" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-20">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-mjk-gold text-sm font-semibold mb-6">
                Portfolio
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Architectural Designs & Structures
              </h1>
              <p className="text-xl text-white/80">
                Innovative architectural solutions that blend aesthetics with functionality. 
                Explore our design portfolio showcasing creativity and engineering excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-mjk-blue/10 text-mjk-blue text-sm font-semibold mb-4">
                Our Expertise
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                Design Services
              </h2>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-mjk-cream rounded-2xl p-8 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-mjk-blue/10 flex items-center justify-center mx-auto mb-6">
                    <service.icon className="w-8 h-8 text-mjk-blue" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600">{service.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-mjk-cream border-y border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? "bg-mjk-blue text-white"
                    : "bg-white text-slate-600 hover:bg-mjk-blue/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Design Gallery */}
      <section className="py-24 bg-mjk-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDesigns.map((design, index) => (
              <ScrollReveal key={design.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
                  onClick={() => setSelectedDesign(design)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={design.image}
                      alt={design.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-mjk-gold text-mjk-blue text-xs font-semibold">
                        {design.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-1">{design.title}</h3>
                    </div>
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-600 text-sm line-clamp-2">{design.description}</p>
                    <div className="mt-4 flex items-center gap-2 text-mjk-blue font-semibold text-sm">
                      <Maximize2 className="w-4 h-4" />
                      View Details
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Design Detail Modal */}
      {selectedDesign && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedDesign(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-80">
              <img
                src={selectedDesign.image}
                alt={selectedDesign.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              <button
                onClick={() => setSelectedDesign(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 rounded-full bg-mjk-gold text-mjk-blue text-xs font-semibold mb-3 inline-block">
                  {selectedDesign.category}
                </span>
                <h2 className="text-3xl font-bold text-white">{selectedDesign.title}</h2>
              </div>
            </div>
            <div className="p-8">
              <p className="text-slate-600 text-lg mb-8">{selectedDesign.description}</p>
              
              <h3 className="text-xl font-bold text-slate-900 mb-4">Specifications</h3>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {selectedDesign.specs.map((spec) => (
                  <div key={spec} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-mjk-gold" />
                    <span className="text-slate-700">{spec}</span>
                  </div>
                ))}
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-4">Gallery</h3>
              <div className="grid grid-cols-3 gap-4">
                {selectedDesign.gallery.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`${selectedDesign.title} - ${index + 1}`}
                    className="w-full h-32 object-cover rounded-xl"
                  />
                ))}
              </div>
              
              <div className="mt-8 flex gap-4">
                <Link
                  href="/contact"
                  className="px-6 py-3 bg-mjk-blue text-white font-semibold rounded-xl hover:bg-mjk-blue-light transition-colors"
                >
                  Inquire About This Design
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Design Process */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-mjk-blue/10 text-mjk-blue text-sm font-semibold mb-4">
                Our Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                From Concept to Creation
              </h2>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Understanding your vision and requirements" },
              { step: "02", title: "Concept Design", desc: "Creating initial sketches and 3D models" },
              { step: "03", title: "Development", desc: "Detailed drawings and engineering plans" },
              { step: "04", title: "Construction", desc: "Bringing the design to life" },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <div className="relative">
                  <div className="text-6xl font-bold text-mjk-blue/10 mb-4">{item.step}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-mjk-blue to-mjk-brown">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Design Your Dream Project?
            </h2>
            <p className="text-white/80 mb-8">
              Let&apos;s discuss how we can bring your architectural vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-mjk-gold text-mjk-blue font-semibold rounded-full hover:bg-white transition-colors"
            >
              Schedule a Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
