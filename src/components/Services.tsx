import { motion } from 'motion/react';
import { LayoutDashboard, Store, GraduationCap, Building2, Smartphone, Presentation, Sparkles, Building } from 'lucide-react';

const services = [
  { title: 'Business Website Design', icon: <Presentation size={24} />, desc: 'Modern, high-converting websites for businesses.' },
  { title: 'Landing Pages', icon: <LayoutDashboard size={24} />, desc: 'Optimized single pages designed to capture leads.' },
  { title: 'Portfolio Websites', icon: <Smartphone size={24} />, desc: 'Personal branding sites for freelancers and creatives.' },
  { title: 'Restaurant Websites', icon: <Store size={24} />, desc: 'Menus, reservations, and online ordering integration.' },
  { title: 'Salon & Spa Websites', icon: <Building size={24} />, desc: 'Booking systems and service showcases.' },
  { title: 'Real Estate Websites', icon: <Building2 size={24} />, desc: 'Property listings and agent portfolios.' },
  { title: 'Coaching Institute', icon: <GraduationCap size={24} />, desc: 'Course sales and student registration portals.' },
  { title: 'AI-Powered Solutions', icon: <Sparkles size={24} />, desc: 'Integrating smart workflows and AI tools into your site.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-950 relative border-t border-white/5 overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Services & Solutions
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to specific industries and business needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] hover:border-white/20 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
