import React from 'react';
import { Leaf, Github } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onOpenModal: (key: string) => void;
}

const Layout = ({ children, onOpenModal }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200 selection:bg-emerald-500/30">
      {/* HEADER */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 p-2 rounded-lg shadow-lg shadow-emerald-500/20">
              <Leaf className="text-slate-950" size={20} />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">EcoDispatch</span>
          </div>
          
          <nav className="hidden md:flex gap-10 text-sm font-bold uppercase tracking-widest">
            <button onClick={() => onOpenModal('tech')} className="text-slate-400 hover:text-emerald-400 transition-colors">About Tech</button>
            <button onClick={() => onOpenModal('impact')} className="text-slate-400 hover:text-emerald-400 transition-colors">Global Impact</button>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 py-12">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-white font-bold mb-4 uppercase text-xs tracking-widest text-emerald-500">Resources</h3>
              <div className="flex flex-col gap-3 text-sm">
                <button onClick={() => onOpenModal('docs')} className="text-left text-slate-400 hover:text-white transition-colors">Documentation</button>
                <button onClick={() => onOpenModal('api')} className="text-left text-slate-400 hover:text-white transition-colors">API Reference</button>
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4 uppercase text-xs tracking-widest text-emerald-500">Legal</h3>
              <div className="flex flex-col gap-3 text-sm">
                <button onClick={() => onOpenModal('privacy')} className="text-left text-slate-400 hover:text-white transition-colors">Privacy Policy</button>
                <button onClick={() => onOpenModal('terms')} className="text-left text-slate-400 hover:text-white transition-colors">Terms of Service</button>
              </div>
            </div>
            <div className="flex flex-col items-end justify-between">
               <Github className="text-slate-600 hover:text-white cursor-pointer transition-colors" size={24} />
               <p className="text-[10px] text-slate-600 font-mono mt-4">© 2026 ECODISPATCH_GEO // VER 1.0.4</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;