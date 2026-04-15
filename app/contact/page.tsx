"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  CheckCircle,
  ArrowRight,
  Building2,
  Sparkles,
  HardHat,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Hexagon,
  Star
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

const offices = [
  { city: "Kampala", address: "Plot 45, Kampala Road", phone: "+256 701 234 567", email: "kampala@mjkconsultants.com", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80" },
  { city: "Entebbe", address: "12 Airport Road", phone: "+256 702 345 678", email: "entebbe@mjkconsultants.com", image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80" },
  { city: "Jinja", address: "78 Main Street", phone: "+256 703 456 789", email: "jinja@mjkconsultants.com", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80" },
];

const services = [
  { id: "construction", label: "Construction Services", icon: Building2 },
  { id: "cleaning", label: "Cleaning Services", icon: Sparkles },
  { id: "consulting", label: "Consulting & Design", icon: HardHat },
];

function FloatingGeometries() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ perspective: "1000px" }}>
      {[...Array(3)].map((_, i) => (
        <motion.div key={i} className="absolute" style={{ left: `${15 + i * 35}%`, top: `${20 + (i % 2) * 30}%` }} animate={{ y: [0, -25, 0], rotate: [0, 360] }} transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}>
          <Hexagon className="text-mjk-gold/10 w-16 h-16" strokeWidth={0.5} />
        </motion.div>
      ))}
    </div>
  );
}

export default function ContactPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: (e.clientX / window.innerWidth - 0.5) * 20, y: (e.clientY / window.innerHeight - 0.5) * 20 });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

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
                  Get in Touch
                </span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }} className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60">Let&apos;s Build</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-mjk-gold via-yellow-200 to-mjk-gold animate-textShimmer bg-[length:200%_auto]">Together</span>
              </motion.h1>
            </div>
          </div>
        </section>

        <section className="py-24 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="bg-white/5 rounded-2xl p-8 lg:p-12 border border-white/10">
                  <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
                  {isSubmitted ? (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                      <div className="w-20 h-20 rounded-full bg-mjk-gold/20 flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-10 h-10 text-mjk-gold" /></div>
                      <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                      <p className="text-slate-400 mb-6">Thank you for contacting us. We&apos;ll get back to you within 24 hours.</p>
                      <button onClick={() => { setIsSubmitted(false); setFormData({ name: "", email: "", phone: "", service: "", message: "" }); }} className="px-6 py-3 bg-mjk-gold text-slate-950 font-semibold rounded-full hover:scale-105 transition-transform">Send Another Message</button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div><label className="block text-sm font-medium text-slate-300 mb-2">Your Name *</label><input type="text" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-mjk-gold focus:ring-1 focus:ring-mjk-gold outline-none transition-all" placeholder="John Doe" /></div>
                        <div><label className="block text-sm font-medium text-slate-300 mb-2">Email Address *</label><input type="email" name="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-mjk-gold focus:ring-1 focus:ring-mjk-gold outline-none transition-all" placeholder="john@example.com" /></div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div><label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label><input type="tel" name="phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-mjk-gold focus:ring-1 focus:ring-mjk-gold outline-none transition-all" placeholder="+256 700 000 000" /></div>
                        <div><label className="block text-sm font-medium text-slate-300 mb-2">Service Interested In</label><select name="service" value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-mjk-gold focus:ring-1 focus:ring-mjk-gold outline-none transition-all"><option value="" className="bg-slate-900">Select a service</option>{services.map((service) => (<option key={service.id} value={service.id} className="bg-slate-900">{service.label}</option>))}</select></div>
                      </div>
                      <div><label className="block text-sm font-medium text-slate-300 mb-2">Your Message *</label><textarea name="message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required rows={5} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-mjk-gold focus:ring-1 focus:ring-mjk-gold outline-none transition-all resize-none" placeholder="Tell us about your project..." /></div>
                      <button type="submit" disabled={isSubmitting} className="w-full px-8 py-4 bg-mjk-gold text-slate-950 font-semibold rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-2 disabled:opacity-70">{isSubmitting ? (<><div className="w-5 h-5 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />Sending...</>) : (<>Send Message <Send className="w-5 h-5" /></>)}</button>
                    </form>
                  )}
                </div>
              </motion.div>

              <div className="space-y-8">
                <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <div className="bg-mjk-blue/30 rounded-2xl p-8 border border-white/10">
                    <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4"><div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0"><MapPin className="w-6 h-6 text-mjk-gold" /></div><div><h4 className="font-semibold text-white mb-1">Head Office</h4><p className="text-slate-400">Plot 45, Kampala Road<br />Kampala, Uganda</p></div></div>
                      <div className="flex items-start gap-4"><div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0"><Phone className="w-6 h-6 text-mjk-gold" /></div><div><h4 className="font-semibold text-white mb-1">Phone</h4><p className="text-slate-400">+256 701 234 567<br />+256 772 345 678</p></div></div>
                      <div className="flex items-start gap-4"><div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0"><Mail className="w-6 h-6 text-mjk-gold" /></div><div><h4 className="font-semibold text-white mb-1">Email</h4><p className="text-slate-400">info@mjkconsultants.com<br />projects@mjkconsultants.com</p></div></div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-white/10">
                      <h4 className="font-semibold text-white mb-4">Follow Us</h4>
                      <div className="flex gap-4">
                        {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                          <a key={index} href="#" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-mjk-gold hover:text-slate-950 transition-colors"><Icon className="w-5 h-5" /></a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-slate-900/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <span className="text-mjk-gold text-sm font-semibold tracking-widest uppercase mb-4 block">Our Locations</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-white">Regional Offices</h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {offices.map((office, index) => (
                <motion.div key={office.city} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }} whileHover={{ y: -10 }} className="rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                  <div className="h-48 overflow-hidden"><img src={office.image} alt={office.city} className="w-full h-full object-cover" /></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-4">{office.city} Office</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3"><MapPin className="w-4 h-4 text-mjk-gold mt-0.5" /><span className="text-slate-400">{office.address}</span></div>
                      <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-mjk-gold" /><a href={`tel:${office.phone}`} className="text-slate-400 hover:text-mjk-gold">{office.phone}</a></div>
                      <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-mjk-gold" /><a href={`mailto:${office.email}`} className="text-slate-400 hover:text-mjk-gold">{office.email}</a></div>
                    </div>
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
              <div className="absolute inset-0"><div className="absolute top-0 right-0 w-96 h-96 bg-mjk-gold/10 rounded-full blur-3xl" /><div className="absolute bottom-0 left-0 w-96 h-96 bg-mjk-gold/10 rounded-full blur-3xl" /></div>
              <div className="relative z-10 px-8 py-20 md:px-16 md:py-24 text-center">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">We Respond Within 24 Hours</h2>
                <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">Our team is ready to discuss your project needs and provide a detailed quote.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="tel:+256701234567" className="px-8 py-4 bg-mjk-gold text-slate-950 font-semibold rounded-full hover:scale-105 transition-transform">Call Us Now</a>
                  <a href="mailto:info@mjkconsultants.com" className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-colors">Email Us</a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
