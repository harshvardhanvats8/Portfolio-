import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <Link to="/" className="text-2xl font-bold tracking-tight text-white mb-2 block">
            Harsh<span className="text-indigo-400">Vardhan</span>.
          </Link>
          <p className="text-slate-400 text-sm max-w-sm">
            I build modern websites and digital experiences that help businesses grow.
          </p>
        </div>
        
        <div className="flex gap-4">
          <a href="#" className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
            <Github size={20} />
          </a>
          <a href="#" className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="#" className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
            <Twitter size={20} />
          </a>
          <a href="mailto:harshvardhanvats8@gmail.com" className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-12 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Harsh Vardhan. All rights reserved.</p>
        <Link to="/admin" className="text-slate-600 hover:text-slate-400 mt-2 inline-block">
          Admin Login
        </Link>
      </div>
    </footer>
  );
}
