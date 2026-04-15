"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Building2, 
  Sparkles, 
  HardHat, 
  ArrowRight, 
  CheckCircle,
  FileText,
  Home,
  Factory,
  Brush,
  Shield,
  Clock,
  Leaf
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const mainServices = [
  {
    icon: Building2,
    title: "Construction Services",
    description: "From residential homes to commercial complexes, we deliver construction excellence with precision and quality.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    href: "/services/construction",
    features: [
      "Commercial & Residential Buildings",
      "Industrial Facilities",
      "Infrastructure Development",
      "Renovation & Remodeling",
      "Project Management"
    ],
    color: "from-blue-600 to-blue-800"
  },
  {
    icon: Sparkles,
    title: "Cleaning Services",
    description: "Professional cleaning solutions that maintain pristine environments for homes, offices, and industrial spaces.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
    href: "/services/cleaning",
    features: [
      "Office & Commercial Cleaning",
      "Residential Deep Cleaning",
      "Post-Construction Cleaning",
      "Industrial Facility Cleaning",
      "Regular Maintenance Programs"
    ],
    color: "from-amber-600 to-amber-800"
  },
  {
    icon: HardHat,
    title: "Consulting & Design",
    description: "Expert architectural and engineering consulting to guide your project from concept to completion.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    href: "/services/consulting",
    features: [
      "Architectural Design",
      "Structural Engineering",
      "Project Feasibility Studies",
      "Cost Estimation & Budgeting",
      "Construction Supervision"
    ],
    color: "from-slate-600 to-slate-800"
  }
];

const constructionSubservices = [
  {
    icon: Home,
    title: "Residential Construction",
    description: "Custom homes, apartments, and residential complexes built to your specifications.",
  },
  {
    icon: Building2,
    title: "Commercial Construction",
    description: "Office buildings, retail spaces, and commercial facilities with modern amenities.",
  },
  {
    icon: Factory,
    title: "Industrial Construction",
    description: "Factories, warehouses, and industrial facilities designed for efficiency.",
  },
];

const cleaningSubservices = [
  {
    icon: Brush,
    title: "Deep Cleaning",
    description: "Thorough cleaning of all spaces including hard-to-reach areas and detailed sanitization.",
  },
  {
    icon: Shield,
    title: "Disinfection Services",
    description: "Professional-grade disinfection for health and safety compliance.",
  },
  {
    icon: Clock,
    title: "Scheduled Maintenance",
    description: "Regular cleaning programs tailored to your schedule and requirements.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description: "We begin with understanding your requirements, budget, and timeline.",
  },
  {
    number: "02",
    title: "Planning & Design",
    description: "Our experts create detailed plans and designs tailored to your needs.",
  },
  {
    number: "03",
    title: "Execution",
    description: "Skilled teams bring the plans to life with quality craftsmanship.",
  },
  {
    number: "04",
    title: "Quality Assurance",
    description: "Rigorous inspections ensure everything meets our high standards.",
  },
  {
    number: "05",
    title: "Handover",
    description: "Final delivery with documentation and ongoing support.",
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

export default function ServicesPage() {
  return (
    <main className="relative overflow-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-mjk-blue pt-32">
        <div className="absolute inset-0 opacity-20">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')`,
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
                Our Services
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Comprehensive Solutions for Every Need
              </h1>
              <p className="text-xl text-white/80">
                From groundbreaking construction to spotless cleaning, we deliver 
                excellence across all our service lines.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {mainServices.map((service, index) => (
              <ScrollReveal key={service.title}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}>
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${service.color} text-white text-sm font-semibold mb-6`}>
                      <service.icon className="w-4 h-4" />
                      {service.title}
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-slate-600 text-lg mb-8">
                      {service.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-mjk-gold" />
                          <span className="text-slate-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-mjk-blue text-white font-semibold rounded-xl hover:bg-mjk-blue-light transition-colors"
                    >
                      Learn More
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[400px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mjk-blue/40 to-transparent" />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Sub-services */}
      <section className="py-24 bg-mjk-cream">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-mjk-blue/10 text-mjk-blue text-sm font-semibold mb-4">
                Construction
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                Specialized Construction Services
              </h2>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8">
            {constructionSubservices.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl p-8 shadow-lg"
                >
                  <div className="w-14 h-14 rounded-xl bg-mjk-blue/10 flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-mjk-blue" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600">{service.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cleaning Sub-services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-amber-500/10 text-amber-600 text-sm font-semibold mb-4">
                Cleaning
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                Professional Cleaning Solutions
              </h2>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8">
            {cleaningSubservices.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-mjk-cream rounded-2xl p-8"
                >
                  <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600">{service.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-mjk-blue">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-mjk-gold text-sm font-semibold mb-4">
                How We Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Our Proven Process
              </h2>
              <p className="text-white/70 max-w-2xl mx-auto">
                A streamlined approach that ensures quality and efficiency from start to finish.
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <ScrollReveal key={step.number} delay={index * 0.1}>
                <div className="relative">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                    <div className="text-4xl font-bold text-mjk-gold mb-4">{step.number}</div>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-white/70 text-sm">{step.description}</p>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-mjk-gold" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <span className="inline-block px-4 py-2 rounded-full bg-mjk-blue/10 text-mjk-blue text-sm font-semibold mb-4">
                Why Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                Why Choose MJK Services?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Experienced Team",
                    description: "Over 50 skilled professionals with decades of combined experience.",
                  },
                  {
                    title: "Quality Guaranteed",
                    description: "ISO certified processes with rigorous quality control at every stage.",
                  },
                  {
                    title: "Timely Delivery",
                    description: "We respect your time and consistently meet project deadlines.",
                  },
                  {
                    title: "Competitive Pricing",
                    description: "Transparent pricing with no hidden costs or surprises.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-mjk-gold/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-mjk-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                  alt="Construction team"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-mjk-gold rounded-2xl p-6 shadow-xl">
                  <div className="text-3xl font-bold text-mjk-blue">500+</div>
                  <div className="text-mjk-blue/80">Projects Completed</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-mjk-blue to-mjk-brown">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-white/80 mb-8">
              Contact us today for a free consultation and quote tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-mjk-gold text-mjk-blue font-semibold rounded-full hover:bg-white transition-colors"
              >
                Request a Quote
              </Link>
              <Link
                href="/projects"
                className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
