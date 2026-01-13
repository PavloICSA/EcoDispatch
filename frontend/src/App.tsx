import React, { useState } from 'react';
import { Leaf, Globe, BarChart3, X, Shield, Github, Cpu, Scale, Earth, Sun, Moon, Loader2 } from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [priority, setPriority] = useState(0.8);
  const [result, setResult] = useState<number | null>(null);
  const [savings, setSavings] = useState<number | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // CHANGED: nodes is now a state so it can update when the API returns live data
  const [nodes, setNodes] = useState([
    { id: 1, name: "Sweden (Hydro/Wind)", carbon: 15, latency: 180 },
    { id: 2, name: "USA East (Natural Gas)", carbon: 410, latency: 25 },
    { id: 3, name: "France (Nuclear)", carbon: 55, latency: 110 },
    { id: 4, name: "Germany (Coal/Solar Mix)", carbon: 350, latency: 45 },
    { id: 5, name: "UK (Gas/Wind)", carbon: 220, latency: 65 },
    { id: 6, name: "Singapore (Gas)", carbon: 490, latency: 190 },
    { id: 7, name: "Canada (Hydro)", carbon: 35, latency: 95 },
    { id: 8, name: "Australia (Coal/PV)", carbon: 620, latency: 240 },
  ]);

  const handleDispatch = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          green_priority: priority
        }),
      });

      if (!response.ok) throw new Error("Backend Error");

      const data = await response.json();
      
      // 1. Set the winning ID
      setResult(data.recommended_node_id);

      // 2. Update the UI cards with the live pings and carbon fluctuations
      if (data.all_nodes) {
        setNodes(prevNodes => 
          prevNodes.map(node => {
            const liveData = data.all_nodes.find((n: any) => n.id === node.id);
            return liveData ? { ...node, carbon: liveData.carbon, latency: liveData.latency } : node;
          })
        );
      }

      // 3. Update the Impact savings using the backend's real-time math
      if (data.live_stats && data.worst_case_carbon) {
        const saved = Math.round(
          ((data.worst_case_carbon - data.live_stats.carbon) / data.worst_case_carbon) * 100
        );
        setSavings(saved);
      }
    } catch (e) { 
      alert("Backend Offline! Ensure you ran with sudo: 'sudo python3 -m uvicorn main:app --reload'"); 
    } finally {
      setIsLoading(false);
    }
  };

  const modalContent: Record<string, { title: string, icon: any, content: React.ReactNode }> = {
  tech: {
    title: "System Architecture & Engineering",
    icon: <Cpu className="text-emerald-500" />,
    content: (
      <div className="space-y-4 text-justify leading-relaxed">
        <p>
          The <strong>EcoDispatch GEO</strong> engine is built upon a high-performance hybrid architecture designed for extreme-low-latency decision making. At its core lies a proprietary optimization module engineered in <strong>C++17</strong>. By leveraging compiled machine code, the system achieves sub-microsecond execution times, ensuring that the process of finding a "green" route never becomes a bottleneck in the network stack.
        </p>
        
        <p>
          The orchestration layer utilizes <strong>FastAPI</strong> for asynchronous request handling, providing a modern, high-throughput interface. Integration between the Python-based API and the C++ core is managed via the <code>ctypes</code> foreign function interface, allowing for zero-copy data transfer and direct memory access. This ensures that telemetry data—including real-time ICMP pings and grid carbon intensity—is processed with maximum hardware efficiency.
        </p>
      </div>
    )
  },
  impact: {
    title: "Global Environmental Impact",
    icon: <Earth className="text-emerald-400" />,
    content: (
      <div className="space-y-4 text-justify leading-relaxed">
        <p>
          With global data center energy consumption currently exceeding <strong>200 terawatt-hours per year</strong>, the digital infrastructure sector accounts for approximately 3% of global electricity demand. EcoDispatch addresses this challenge through <strong>Temporal and Spatial Workload Shifting</strong>—a strategy often referred to as "Follow the Wind" computing.
        </p>
        
        <p>
          By dynamically routing non-urgent compute tasks to geographic regions where renewable penetration (wind, solar, and hydro) is currently peaking, we minimize reliance on "marginal" fossil fuel plants. This adaptive routing enables a significant reduction in the operational carbon footprint of cloud services without requiring physical hardware modifications, turning the global network into a more flexible, sustainable organism.
        </p>
      </div>
    )
  },
  privacy: {
    title: "Data Sovereignty & Privacy",
    icon: <Shield className="text-cyan-400" />,
    content: (
      <div className="space-y-4 text-justify leading-relaxed">
        <p>
          In an era of increasing surveillance, EcoDispatch is built on the principle of <strong>Privacy by Design</strong>. Our optimization engine is strictly <strong>stateless</strong>; it does not cache, log, or inspect the payload of the workloads it routes. We operate exclusively at the metadata and infrastructure telemetry level.
        </p>
        <p>
          The system prioritizes <strong>Data Sovereignty</strong> by allowing users to set hard constraints on geographic routing, ensuring sensitive data never enters jurisdictions with incompatible privacy laws. By focusing on network performance and environmental metrics rather than user identity, we provide a transparent, trustless solution for the modern enterprise.
        </p>
      </div>
    )
  },
  terms: {
    title: "Terms of Engineering Ethics",
    icon: <Scale className="text-amber-400" />,
    content: (
      <div className="space-y-4 text-justify leading-relaxed">
        <p>
          Usage of the EcoDispatch GEO framework implies a commitment to the ethical deployment of compute resources. This project is an open-source contribution developed for the <strong>EnviroCast GEO Hackathon</strong>, aimed at fostering innovation in sustainable computing.
        </p>
        <p>
          Users are encouraged to utilize this engine for the betterment of global digital efficiency. We prohibit the use of this technology for the optimization of malicious activities, including botnets or energy-intensive cryptomining on non-renewable grids. By using this tool, you join a community of engineers dedicated to reconciling technological progress with the preservation of our planetary boundaries.
        </p>
      </div>
    )
  }
};

  const theme = {
    bg: isDark ? 'bg-slate-950' : 'bg-slate-50',
    nav: isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white/80 border-slate-200',
    card: isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50',
    nodeCard: isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-sm',
    text: isDark ? 'text-slate-200' : 'text-slate-900',
    subtext: isDark ? 'text-slate-500' : 'text-slate-400',
    headerText: isDark ? 'text-white' : 'text-slate-900',
    footer: isDark ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-200',
    modal: isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
  };

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} transition-colors duration-500 flex flex-col font-sans selection:bg-emerald-500/30`}>
      <nav className={`p-6 border-b ${theme.nav} backdrop-blur-md sticky top-0 z-50 transition-colors duration-500`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Leaf className="text-emerald-500 fill-emerald-500/10" size={28} />
            <span className={`text-4xl font-black tracking-tighter ${theme.headerText}`}>EcoDispatch</span>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-8 text-xl font-black uppercase tracking-widest">
              <button onClick={() => setActiveModal('tech')} className={`${theme.subtext} hover:text-emerald-500 cursor-pointer`}>About Tech</button>
              <button onClick={() => setActiveModal('impact')} className={`${theme.subtext} hover:text-emerald-500 cursor-pointer`}>Global Impact</button>
            </div>
            
            <button 
              onClick={() => setIsDark(!isDark)}
              className={`p-3 rounded-2xl ${isDark ? 'bg-slate-800 text-amber-400' : 'bg-slate-100 text-slate-600'} hover:scale-110 transition-all cursor-pointer`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="space-y-12">
          <div className={`${theme.card} p-10 rounded-[3rem] border scale-105 origin-top transition-all duration-500`}>
            <h2 className={`flex items-center gap-4 mb-10 font-bold ${theme.headerText} text-2xl border-b ${isDark ? 'border-slate-800' : 'border-slate-100'} pb-6`}>
              <BarChart3 size={28} className="text-emerald-500" /> Control Panel
            </h2>
            
            <div className="space-y-4 mb-10">
              <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-3">
                <span className="text-cyan-500">Latency-First</span>
                <span className="text-emerald-500">Carbon-Aware</span>
              </div>
              <input 
                type="range" min="0" max="1" step="0.1" 
                value={priority} 
                onChange={(e) => setPriority(parseFloat(e.target.value))}
                className={`w-full h-3 ${isDark ? 'bg-slate-800' : 'bg-slate-100'} rounded-xl appearance-none cursor-pointer accent-emerald-500`} 
              />
              <p className={`text-center text-[12px] ${theme.subtext} font-mono tracking-widest pt-2 uppercase`}>
                Strategy Weight: {priority.toFixed(1)}
              </p>
            </div>

            <button 
              onClick={handleDispatch} 
              disabled={isLoading}
              className={`w-full flex items-center justify-center gap-3 bg-emerald-600 py-6 rounded-2xl font-black text-lg text-white hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-900/20 active:scale-95 cursor-pointer uppercase tracking-tighter disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {isLoading ? <Loader2 className="animate-spin" /> : 'Compute Optimal Path'}
            </button>
          </div>

          {savings !== null && (
            <div className={`${isDark ? 'bg-emerald-500/5 border-emerald-500/30' : 'bg-white border-emerald-100'} p-12 rounded-[3rem] border text-center animate-in zoom-in duration-700 shadow-xl ${!isDark && 'shadow-emerald-100/50'}`}>
              <p className="text-emerald-500 text-xl font-black uppercase tracking-[0.3em] mb-4">Total Impact</p>
              <p className="text-emerald-500 text-8xl font-black tracking-tighter drop-shadow-[0_0_15px_rgba(16,185,129,0.2)]">-{savings}%</p>
              <p className={`${theme.subtext} text-xs mt-6 font-black uppercase tracking-widest font-mono`}>Emissions Mitigated</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <h3 className={`${theme.subtext} text-[20px] font-black uppercase tracking-[0.2em] ml-4 mb-4`}>Live Cluster Status</h3>
          
          <div className="space-y-6 max-h-[75vh] overflow-y-auto px-4 py-4 custom-scrollbar">
            {nodes.map((n) => (
              <div 
                key={n.id} 
                className={`p-8 rounded-[2.5rem] border transition-all duration-500 ${
                  result === n.id 
                    ? `scale-[1.02] z-10 relative ${isDark ? 'bg-emerald-500/5 border-emerald-500 shadow-[0_20px_50px_rgba(16,185,129,0.15)]' : 'bg-white border-emerald-500 shadow-2xl shadow-emerald-200/50'}` 
                    : `${theme.nodeCard} opacity-60 hover:opacity-100`
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-6">
                    <div className={`p-3 rounded-2xl ${result === n.id ? (isDark ? 'bg-emerald-500/20' : 'bg-emerald-50') : (isDark ? 'bg-slate-800/50' : 'bg-slate-50')}`}>
                      <Globe className={result === n.id ? 'text-emerald-500' : theme.subtext} size={28}/>
                    </div>
                    <span className={`text-2xl font-bold tracking-tight ${result === n.id ? theme.headerText : theme.subtext}`}>
                      {n.name}
                    </span>
                  </div>
                  {result === n.id && (
                    <span className="bg-emerald-500 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">Optimal Path</span>
                  )}
                </div>

                <div className="flex gap-16 mt-8 ml-2">
                  <div className="space-y-2">
                    <p className={`${theme.subtext} text-[10px] font-bold uppercase tracking-widest`}>Carbon Intensity</p>
                    <p className={`font-mono text-2xl font-bold ${result === n.id ? 'text-emerald-500' : theme.text}`}>{n.carbon} <span className="text-xs opacity-50 font-bold">g/kWh</span></p>
                  </div>
                  <div className="space-y-2">
                    <p className={`${theme.subtext} text-[10px] font-bold uppercase tracking-widest`}>Network Latency</p>
                    <p className={`font-mono text-2xl font-bold ${result === n.id ? 'text-cyan-500' : theme.text}`}>{n.latency} <span className="text-xs opacity-50 font-bold">ms</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className={`border-t ${theme.footer} p-12 mt-auto transition-colors duration-500`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 px-6">
          <div className="flex gap-8 text-[20px] font-black uppercase tracking-widest">
            <button onClick={() => setActiveModal('privacy')} className={`${theme.subtext} hover:text-emerald-500 cursor-pointer transition-colors`}>Privacy</button>
            <button onClick={() => setActiveModal('terms')} className={`${theme.subtext} hover:text-emerald-500 cursor-pointer transition-colors`}>Terms</button>
            <a href="https://github.com/PavloICSA/EcoDispatch" target="_blank" rel="noreferrer" className={`flex items-center gap-2 ${theme.subtext} hover:text-emerald-500 transition-colors`}>
              <Github size={14}/> GitHub Reference
            </a>
          </div>
          <p className={`${isDark ? 'text-slate-700' : 'text-slate-300'} text-[20px] font-mono tracking-widest uppercase`}>© 2026 EcoDispatch GEO</p>
        </div>
      </footer>

      {activeModal && (
        <div className={`fixed inset-0 ${isDark ? 'bg-slate-950/95' : 'bg-slate-900/40'} backdrop-blur-xl flex items-center justify-center p-6 z-[100] animate-in fade-in duration-300`}>
          <div className={`${theme.modal} max-w-2xl w-full rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300`}>
            <div className={`p-8 border-b ${isDark ? 'border-slate-800 bg-slate-900/50' : 'border-slate-100 bg-slate-50'} flex justify-between items-center`}>
              <div className="flex items-center gap-3">
                {modalContent[activeModal].icon}
                <h2 className={`text-xl font-bold ${theme.headerText}`}>{modalContent[activeModal].title}</h2>
              </div>
              <button onClick={() => setActiveModal(null)} className={`${theme.subtext} hover:text-emerald-500 bg-slate-500/10 p-2 rounded-full cursor-pointer transition-colors`}><X size={20}/></button>
            </div>
            <div className={`p-10 max-h-[60vh] overflow-y-auto ${isDark ? 'text-slate-300' : 'text-slate-600'} text-s leading-relaxed space-y-4`}>
              {modalContent[activeModal].content}
            </div>
            <div className={`p-8 border-t ${isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
              <button onClick={() => setActiveModal(null)} className={`w-full ${isDark ? 'bg-slate-800' : 'bg-white border border-slate-200'} py-4 rounded-2xl font-black uppercase tracking-widest text-s hover:bg-emerald-600 hover:text-white transition-all cursor-pointer`}>Return to Dashboard</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}