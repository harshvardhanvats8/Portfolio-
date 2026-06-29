import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              About Me
            </h2>
            <div className="space-y-6 text-lg text-slate-400">
              <p>
                I am a first-year Mechanical Engineering student at RGIPT, Jais with a deep passion for web design, AI, branding, and social media management.
              </p>
              <p>
                My journey into tech is driven by a desire to create premium business websites and digital experiences. I believe that a brand's online presence should be as meticulously engineered as a physical product—combining form, function, and performance.
              </p>
              <p>
                I am continuously learning and building real-world projects, constantly seeking to integrate the latest AI workflows to boost productivity and deliver exceptional results for my clients.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-4xl font-bold text-white mb-2">2+</h3>
                <p className="text-sm text-slate-400">Years Experience</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-4xl font-bold text-white mb-2">10+</h3>
                <p className="text-sm text-slate-400">Projects Completed</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden bg-slate-900 border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80"
                alt="Workspace"
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full border-4 border-slate-950 bg-indigo-500 flex items-center justify-center">
              <span className="text-white font-bold text-center leading-tight">Web<br/>Dev</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
