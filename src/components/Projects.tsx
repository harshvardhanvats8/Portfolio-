import { motion } from 'motion/react';
import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'Salon & Spa Dashboard',
    link: 'https://spa-and-salon.vercel.app/',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Tailwind', 'Dashboard'],
    description: 'A comprehensive management dashboard for salon and spa owners to manage bookings, staff, and services.',
    features: ['Real-time bookings', 'Staff management', 'Service catalog'],
    problem: 'Streamlines daily operations and reduces manual booking errors.'
  },
  {
    title: 'Coaching & Counselling',
    link: 'https://coching-company.vercel.app/',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    tags: ['Next.js', 'UI/UX', 'Landing Page'],
    description: 'A premium landing page for a coaching and counselling institute focusing on user trust and clear conversion paths.',
    features: ['Appointment booking', 'Testimonial showcases', 'Clean typography'],
    problem: 'Builds online credibility and increases client conversions.'
  },
  {
    title: 'Restaurant Dashboard',
    link: 'https://2-min-junction.vercel.app/',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
    tags: ['Web Design', 'React', 'Analytics'],
    description: 'An operational dashboard for a restaurant to track orders, manage inventory, and view sales analytics.',
    features: ['Order tracking', 'Menu management', 'Sales overview'],
    problem: 'Provides actionable insights into daily restaurant performance.'
  },
  {
    title: 'Real Estate Dashboard',
    link: 'https://nav-durga-constructions.vercel.app/',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    tags: ['Dashboard', 'Real Estate', 'Frontend'],
    description: 'A sophisticated property management dashboard for real estate developers and agents.',
    features: ['Property listings', 'Lead management', 'Project tracking'],
    problem: 'Centralizes property data and accelerates lead response times.'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured Work
            </h2>
            <p className="text-slate-400">
              A selection of premium dashboards and websites built to solve real business problems and elevate brands.
            </p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
            View All Projects <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative flex flex-col bg-white/[0.02] rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute top-4 right-4 z-20 flex gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-xs font-medium text-white border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
                <p className="text-slate-400 mb-6 flex-1">
                  {project.description}
                </p>
                <div className="space-y-3 mb-6">
                  <div className="text-sm">
                    <span className="text-white font-medium">Key Features:</span>{' '}
                    <span className="text-slate-400">{project.features.join(', ')}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-white font-medium">Value Added:</span>{' '}
                    <span className="text-slate-400">{project.problem}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
