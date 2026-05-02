import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="md:hidden sticky top-0 z-[100] w-full bg-background/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center">
        <h1 className="text-2xl font-bold tracking-tighter" style={{ fontFamily: "'Carena', sans-serif" }}>
          GAME<span className="text-brand-accent">HUB</span>
        </h1>
      </Link>
      
      <a 
        href="https://fitrimahadzir.my/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="p-2 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all"
      >
        <Home className="w-5 h-5" />
      </a>
    </nav>
  );
}
