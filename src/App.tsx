import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { cn } from './lib/utils';
import Lenis from 'lenis';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header>
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-6",
        isScrolled ? "glass-nav py-4" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center shadow-xl shadow-brand-600/20">
              <span className="text-white font-bold text-2xl">K</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-none text-slate-900">Dr. S.K. Khatri</span>
              <span className="text-[10px] font-bold text-brand-600 uppercase tracking-[0.2em] mt-1">Dental Excellence</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-bold text-slate-600 hover:text-brand-600 transition-all duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a href="tel:+919926052982" className="btn-primary !py-2.5 !px-6 text-sm">
              <Phone size={16} />
              Book Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden w-12 h-12 flex items-center justify-center bg-white rounded-2xl shadow-soft border border-slate-100 text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="absolute top-full left-6 right-6 mt-4 bg-white/90 backdrop-blur-2xl rounded-[2rem] border border-slate-200/50 p-8 flex flex-col gap-6 md:hidden shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-400 to-brand-600" />
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-bold text-slate-900 flex items-center justify-between group"
                >
                  {link.name}
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </div>
                </a>
              ))}
              <a href="tel:+919926052982" className="btn-primary mt-4">
                <Phone size={20} />
                Emergency Call
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-100/30 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-brand-50/40 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-brand-50 border border-brand-100 text-brand-700 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Indore's Premier Dental Studio
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-bold text-slate-900 leading-[1] mb-8">
            Advanced Care <br />
            <span className="text-gradient">You Can Trust</span>
          </h1>
          <p className="text-xl text-slate-600 mb-12 max-w-lg leading-relaxed font-medium">
            Experience world-class dental treatments with unmatched comfort, precision, and personalized care in the heart of Indore.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a href="#contact" className="btn-primary">Book Appointment</a>
            <a href="tel:+919926052982" className="btn-secondary">
              <Phone size={20} />
              Call Practice
            </a>
          </div>
          <div className="mt-12 flex items-center gap-6 p-6 bg-white/50 backdrop-blur-sm rounded-3xl border border-white/50 inline-flex">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-2xl border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
                  <img src={`https://picsum.photos/seed/patient${i}/100/100`} alt="Patient" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-sm font-bold text-slate-900">4.8/5 <span className="text-slate-500 font-medium ml-1">from 281+ Patients</span></p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="aspect-[4/5] md:aspect-square rounded-[3rem] overflow-hidden shadow-2xl shadow-brand-900/10 border-[12px] border-white">
            <img 
              src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1470&auto=format&fit=crop" 
              alt="Modern Dental Studio" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Stats */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-8 -left-8 bg-white p-8 rounded-[2rem] shadow-premium border border-slate-100 hidden sm:block"
          >
            <p className="text-4xl font-bold text-brand-600">15+</p>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Years Experience</p>
          </motion.div>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -right-8 bg-slate-900 p-8 rounded-[2rem] shadow-premium hidden sm:block"
          >
            <p className="text-4xl font-bold text-white">5k+</p>
            <p className="text-xs font-bold text-brand-400 uppercase tracking-widest mt-1">Happy Patients</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Excellence in <br />
            <span className="text-gradient">Modern Dentistry</span>
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
            With over 15 years of clinical expertise, Dr. S.K. Khatri combines artistic precision with advanced medical science to provide Indore's most sophisticated dental care.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {[
              "Root Canal Specialist",
              "Implant Expert",
              "Orthodontic Care",
              "Digital Dentistry",
              "Painless Procedures",
              "Sterile Environment"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-bold text-slate-700">{item}</span>
              </div>
            ))}
          </div>
          <a href="#contact" className="btn-primary inline-flex">Schedule Consultation</a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 lg:order-2"
        >
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-premium border-[12px] border-white">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop" 
                alt="Dr. S.K. Khatri at work" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-50 rounded-full -z-10 blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const [selectedService, setSelectedService] = useState<null | typeof services[0]>(null);

  const services = [
    { 
      title: "Root Canal Treatment", 
      desc: "Painless procedures using advanced rotary endodontics to save your natural teeth.", 
      icon: "🦷",
      details: "Our Root Canal Treatment (RCT) is performed using the latest rotary endodontic technology, ensuring a faster, more precise, and virtually painless experience. We focus on preserving your natural tooth structure while eliminating infection and preventing future complications.",
      features: ["Single-sitting RCT available", "Digital imaging for precision", "Advanced sterilization", "Post-treatment care"]
    },
    { 
      title: "Dental Implants", 
      desc: "Premium titanium implants for a lifetime of natural-looking smiles.", 
      icon: "✨",
      details: "Restore your smile and confidence with our premium dental implant solutions. We use high-grade titanium implants that integrate seamlessly with your jawbone, providing a stable and permanent foundation for natural-looking crowns.",
      features: ["Computer-guided placement", "High-quality titanium", "Natural appearance", "Improved chewing function"]
    },
    { 
      title: "Invisalign & Braces", 
      desc: "Modern orthodontic solutions for perfectly aligned teeth at any age.", 
      icon: "📏",
      details: "Achieve the perfect alignment with our range of orthodontic treatments. From traditional metal braces to nearly invisible clear aligners (Invisalign), we provide customized plans for both children and adults.",
      features: ["Clear aligners (Invisalign)", "Ceramic & Metal braces", "Digital smile planning", "Retainer support"]
    },
    { 
      title: "Smile Makeover", 
      desc: "Veneers and professional whitening for a celebrity-grade smile.", 
      icon: "💎",
      details: "Transform your appearance with a comprehensive smile makeover. We combine porcelain veneers, professional teeth whitening, and gum contouring to create a balanced, radiant, and youthful smile.",
      features: ["Porcelain veneers", "Laser teeth whitening", "Gum contouring", "Full mouth rehabilitation"]
    },
    { 
      title: "Oral Surgery", 
      desc: "Expert wisdom tooth extractions and minor oral surgeries with care.", 
      icon: "🛠️",
      details: "Our oral surgery department handles everything from complex wisdom tooth extractions to minor soft tissue procedures. We prioritize patient comfort and use advanced sedation techniques when needed.",
      features: ["Wisdom tooth removal", "Bone grafting", "Biopsies", "Sedation dentistry"]
    },
    { 
      title: "Pediatric Dentistry", 
      desc: "Gentle and fun dental care specifically designed for our young patients.", 
      icon: "👶",
      details: "We create a positive and fear-free environment for children. Our pediatric services focus on preventive care, habit counseling, and gentle treatments to ensure a lifetime of healthy smiles.",
      features: ["Child-friendly environment", "Sealants & Fluoride", "Habit breaking appliances", "Emergency dental care"]
    },
  ];

  return (
    <section id="services" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Our Specialized <br /><span className="text-gradient">Treatments</span></h2>
            <p className="text-lg text-slate-500 font-medium">We combine clinical excellence with a luxury experience to provide the best dental outcomes.</p>
          </div>
          <a href="#contact" className="btn-secondary hidden md:flex">View All Services</a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-premium group cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">{service.desc}</p>
              <div className="mt-8 pt-8 border-t border-slate-50 flex items-center text-brand-600 font-bold text-sm group-hover:gap-2 transition-all">
                Learn More
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-50 hover:text-brand-600 transition-all z-10"
              >
                <X size={24} />
              </button>
              
              <div className="p-8 md:p-12">
                <div className="w-20 h-20 rounded-3xl bg-brand-50 flex items-center justify-center text-5xl mb-8">
                  {selectedService.icon}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{selectedService.title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  {selectedService.details}
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-10">
                  {selectedService.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="font-bold text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#contact" onClick={() => setSelectedService(null)} className="btn-primary flex-1">Book Consultation</a>
                  <a href="tel:+919926052982" className="btn-secondary flex-1">Call for Details</a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { title: "Expert Care", desc: "Dr. S.K. Khatri brings 15+ years of clinical excellence and artistic precision." },
    { title: "Elite Hygiene", desc: "Hospital-grade sterilization and a pristine environment for your safety." },
    { title: "Advanced Tech", desc: "Equipped with the latest digital imaging and laser dental technology." },
    { title: "Patient Comfort", desc: "Sedation options and a gentle approach for a anxiety-free experience." },
  ];

  return (
    <section className="section-padding bg-slate-900 text-white overflow-hidden relative rounded-[4rem] mx-6 my-12">
      <div className="absolute top-0 right-0 w-full h-full opacity-20 -z-0">
        <img src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1074&auto=format&fit=crop" className="w-full h-full object-cover" alt="Clinic" referrerPolicy="no-referrer" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-12 leading-tight">Why Indore Trusts <br /><span className="text-brand-400">Our Practice</span></h2>
            <div className="grid sm:grid-cols-2 gap-10">
              {reasons.map((reason, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400 font-bold text-2xl mb-6">
                    {i + 1}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{reason.title}</h3>
                  <p className="text-slate-400 leading-relaxed font-medium">{reason.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="aspect-square rounded-[4rem] overflow-hidden border-[16px] border-white/10 backdrop-blur-sm">
              <img 
                src="https://images.unsplash.com/photo-1667133295352-ef4c83620e8e?q=80&w=729&auto=format&fit=crop" 
                alt="Modern Clinic" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Rahul Sharma", text: "Best root canal treatment 👍 Good behaviour best doctor. Highly recommended for any dental issues.", rating: 5 },
    { name: "Priya Verma", text: "Well maintained and sophisticated environment. The staff is very professional and Dr. Khatri explains everything clearly.", rating: 5 },
    { name: "Ankit Gupta", text: "After braces, results are amazing. Very happy with my new smile. The treatment was smooth and affordable.", rating: 5 },
  ];

  return (
    <section id="reviews" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 text-amber-400 mb-6">
            {[1, 2, 3, 4, 5].map(i => (
              <svg key={i} className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            ))}
            <span className="text-slate-900 font-bold ml-2">4.8 (281 Reviews)</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Patient <span className="text-gradient">Stories</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-premium"
            >
              <div className="flex items-center gap-1 text-amber-400 mb-6">
                {[1, 2, 3, 4, 5].map(j => (
                  <svg key={j} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-slate-600 italic mb-8 leading-relaxed font-medium">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-600 font-bold text-lg">
                  {review.name[0]}
                </div>
                <span className="font-bold text-slate-900">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WorkingHours = () => {
  const hours = [
    { day: "Monday", time: "9:30 AM – 12 PM, 5 – 9 PM" },
    { day: "Tuesday", time: "9 AM – 12 PM, 5 – 9 PM" },
    { day: "Wednesday", time: "9 AM – 12 PM, 5 – 9 PM" },
    { day: "Thursday", time: "9 AM – 12 PM, 5 – 9 PM" },
    { day: "Friday", time: "9 AM – 12 PM, 5 – 9 PM" },
    { day: "Saturday", time: "9 AM – 12 PM, 5 – 9 PM" },
    { day: "Sunday", time: "10 AM – 12 PM" },
  ];

  return (
    <section className="section-padding">
      <div className="max-w-3xl mx-auto bg-white rounded-[3rem] border border-slate-100 shadow-premium overflow-hidden">
        <div className="bg-slate-900 p-10 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/20 rounded-full blur-2xl" />
          <h2 className="text-4xl font-bold">Working Hours</h2>
          <p className="text-slate-400 mt-3 font-medium tracking-wide uppercase text-xs">Plan your visit accordingly</p>
        </div>
        <div className="p-10 space-y-6 bg-white">
          {hours.map((h, i) => (
            <div key={i} className="flex justify-between items-center py-4 border-b border-slate-50 last:border-0">
              <span className="font-bold text-slate-800 text-lg">{h.day}</span>
              <span className="text-sm font-bold px-4 py-2 rounded-xl transition-all duration-300 text-slate-500 bg-slate-50">
                {h.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Get In <span className="text-gradient">Touch</span></h2>
          <p className="text-lg text-slate-600 mb-12 font-medium">We're here to help you achieve your best smile. Reach out to us via any of the following channels.</p>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-600 flex-shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Phone</p>
                <a href="tel:+919926052982" className="text-xl font-bold text-slate-900 hover:text-brand-600 transition-colors">+91 99260 52982</a>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-600 flex-shrink-0">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">WhatsApp</p>
                <a href="https://wa.me/919926052982" target="_blank" className="text-xl font-bold text-slate-900 hover:text-brand-600 transition-colors">Chat with us</a>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-600 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Address</p>
                <p className="text-lg font-medium text-slate-700 leading-relaxed">
                  7, Shikshak Nagar Royal Regency, Airport Rd, Opposite Axis Bank Branch, Indore, MP 452005
                </p>
                <a href="https://maps.app.goo.gl/4QQsNtnDsGbeVM4C6" target="_blank" className="text-brand-600 font-bold mt-2 inline-block hover:underline">Open in Google Maps</a>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100 relative overflow-hidden">
          <AnimatePresence>
            {formStatus === 'success' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center p-10 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-6">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Request Sent!</h3>
                <p className="text-slate-500 font-medium">We'll get back to you shortly to confirm your appointment.</p>
              </motion.div>
            )}
          </AnimatePresence>
          
          <h3 className="text-2xl font-bold mb-8">Book an Appointment</h3>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-2">Full Name</label>
                <input required type="text" placeholder="John Doe" className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-brand-500 outline-none font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-2">Phone Number</label>
                <input required type="tel" placeholder="+91 00000 00000" className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-brand-500 outline-none font-medium" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-2">Service Required</label>
              <select required className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-brand-500 outline-none text-slate-500 font-medium appearance-none cursor-pointer">
                <option value="">Select Service</option>
                <option>Root Canal (RCT)</option>
                <option>Dental Implants</option>
                <option>Braces</option>
                <option>General Checkup</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-2">Additional Message</label>
              <textarea placeholder="Tell us about your concern..." rows={4} className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-brand-500 outline-none resize-none font-medium"></textarea>
            </div>
            <button 
              disabled={formStatus === 'submitting'}
              type="submit" 
              className="btn-primary w-full py-5 text-lg disabled:opacity-70"
            >
              {formStatus === 'submitting' ? 'Sending...' : 'Confirm Appointment'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const MapSection = () => {
  return (
    <section className="w-full h-[450px] bg-slate-200 grayscale hover:grayscale-0 transition-all duration-700">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22922.620932976937!2d75.80114400069371!3d22.718233603896405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fdebc6ef61df%3A0x1d89efc9ec006272!2sDental%20Clinic%20-%20Dr.S.K.Khatri!5e0!3m2!1sen!2sin!4v1775144305833!5m2!1sen!2sin"
        width="100%" 
        height="100%" 
        style={{ border: 0 }} 
        allowFullScreen 
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-32 right-8 z-40 w-14 h-14 rounded-2xl bg-white shadow-premium border border-slate-100 flex items-center justify-center text-brand-600 hover:bg-brand-50 transition-all hidden md:flex"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" /></svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-brand-500 flex items-center justify-center text-white font-bold text-2xl">K</div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight leading-none">Dr. S.K. Khatri</span>
                <span className="text-[10px] font-bold text-brand-400 uppercase tracking-[0.2em] mt-1">Dental Studio</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed font-medium mb-8">
              Providing world-class dental care with a focus on patient comfort and clinical excellence for over 15 years.
            </p>
            <div className="flex gap-4">
              {['facebook', 'instagram', 'twitter'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current opacity-50" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Reviews', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-slate-400 hover:text-brand-400 transition-colors font-medium">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-8">Services</h4>
            <ul className="space-y-4">
              {['Root Canal', 'Dental Implants', 'Braces', 'Smile Makeover', 'Oral Surgery'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-slate-400 hover:text-brand-400 transition-colors font-medium">{service}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-8">Newsletter</h4>
            <p className="text-slate-400 mb-6 font-medium">Subscribe for dental tips and clinic updates.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email" className="bg-white/5 border-none rounded-xl px-4 py-3 flex-1 focus:ring-2 focus:ring-brand-500 outline-none text-sm" />
              <button className="bg-brand-500 p-3 rounded-xl hover:bg-brand-400 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-medium">
          <p>© {new Date().getFullYear()} Dr. S.K. Khatri Dental Clinic. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <>
      <div className="mobile-action-bar">
        <a href="tel:+919926052982" className="flex-1 bg-white text-slate-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2">
          <Phone size={18} />
          Call
        </a>
        <a href="https://wa.me/919926052982" target="_blank" className="flex-1 bg-brand-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          WhatsApp
        </a>
      </div>
      <a 
        href="https://wa.me/919926052982" 
        target="_blank" 
        className="fixed bottom-8 right-8 z-50 w-20 h-20 bg-[#25D366] text-white rounded-3xl flex items-center justify-center shadow-premium hover:scale-110 transition-all duration-500 hidden md:flex group"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-10 h-10 fill-current group-hover:rotate-12 transition-transform" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
    </>
  );
};

// --- Main App ---

export default function App() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <WorkingHours />
      <Contact />
      <MapSection />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}
