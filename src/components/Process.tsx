import { motion } from 'motion/react';

const steps = [
  { id: '01', title: 'Discovery', desc: 'Understanding your business goals, target audience, and project requirements.' },
  { id: '02', title: 'Planning', desc: 'Creating a strategic roadmap, sitemap, and wireframes for the project.' },
  { id: '03', title: 'UI Design', desc: 'Crafting premium, high-fidelity visual designs with modern aesthetics.' },
  { id: '04', title: 'Development', desc: 'Writing clean, performant code using Next.js, React, and Tailwind CSS.' },
  { id: '05', title: 'Testing', desc: 'Ensuring cross-browser compatibility, responsiveness, and fast load times.' },
  { id: '06', title: 'Deployment', desc: 'Launching your optimized website on reliable hosting platforms like Vercel.' },
  { id: '07', title: 'Support', desc: 'Providing ongoing maintenance, updates, and analytics insights.' },
];

export default function Process() {
  return (
    <section className="py-24 bg-slate-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            How I Work
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A proven, structured process to ensure every project is delivered on time and exceeds expectations.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2 hidden sm:block" />
          
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col sm:flex-row gap-8 items-start sm:items-center ${
                  idx % 2 === 0 ? 'sm:flex-row-reverse' : ''
                }`}
              >
                <div className={`flex-1 sm:text-${idx % 2 === 0 ? 'left' : 'right'} w-full sm:w-1/2`}>
                  <div className={`bg-white/[0.02] border border-white/10 p-6 rounded-3xl ${
                    idx % 2 === 0 ? 'sm:ml-8' : 'sm:mr-8'
                  }`}>
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-sm">{step.desc}</p>
                  </div>
                </div>
                
                <div className="hidden sm:flex relative z-10 w-12 h-12 rounded-full bg-slate-950 border-4 border-indigo-500 items-center justify-center font-mono font-bold text-white shrink-0 mx-auto">
                  {step.id}
                </div>
                
                <div className="flex-1 hidden sm:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
