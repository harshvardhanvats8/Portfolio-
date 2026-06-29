import { motion } from 'motion/react';
import { Layout, Palette, Code, Terminal, Smartphone, Search, PenTool, Brain, Share2, Target, BarChart, MonitorPlay } from 'lucide-react';

const skillCategories = [
  {
    title: 'Design & UI/UX',
    skills: [
      { name: 'UI/UX Design', icon: <Palette size={20} /> },
      { name: 'Website Design', icon: <Layout size={20} /> },
      { name: 'Responsive Design', icon: <Smartphone size={20} /> },
      { name: 'Canva', icon: <PenTool size={20} /> },
    ]
  },
  {
    title: 'Development',
    skills: [
      { name: 'Frontend Development', icon: <Code size={20} /> },
      { name: 'React & Next.js', icon: <MonitorPlay size={20} /> },
      { name: 'Tailwind CSS', icon: <Terminal size={20} /> },
      { name: 'SEO Basics', icon: <Search size={20} /> },
    ]
  },
  {
    title: 'Strategy & AI',
    skills: [
      { name: 'Social Media Management', icon: <Share2 size={20} /> },
      { name: 'Branding', icon: <Target size={20} /> },
      { name: 'Content Strategy', icon: <BarChart size={20} /> },
      { name: 'AI Tools & ChatGPT', icon: <Brain size={20} /> },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My Expertise
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A diverse skill set blending technical proficiency with creative design and strategic thinking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] transition-colors"
            >
              <h3 className="text-xl font-bold text-white mb-6">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-4 text-slate-300">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                      {skill.icon}
                    </div>
                    <span className="font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
