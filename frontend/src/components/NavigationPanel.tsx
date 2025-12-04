import { LayoutDashboard, MessageSquare, Settings, Package, FileText, CreditCard, Truck, Building2, Users } from 'lucide-react';
import { useState } from 'react';
import oceanLogo from '../assets/b5e892ac973ef5483d9ec9e3b94a1cf26f82f433.png';

interface NavigationPanelProps {
  activeView: 'dashboard' | 'voice-chat' | 'invoices' | 'payments' | 'shipments' | 'suppliers' | 'inventory' | 'customers' | 'settings';
  onNavigate: (view: 'dashboard' | 'voice-chat' | 'invoices' | 'payments' | 'shipments' | 'suppliers' | 'inventory' | 'customers' | 'settings') => void;
  onTapToTalk?: () => void;
  onPlayClick?: () => void;
  onPlayHover?: () => void;
  isListening?: boolean;
}

export function NavigationPanel({ activeView, onNavigate, onTapToTalk, onPlayClick, onPlayHover, isListening = false }: NavigationPanelProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleTap = () => {
    setIsAnimating(true);
    onTapToTalk?.();

    // Reset animation after it completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 1500);
  };

  return (
    <aside className="w-[240px] bg-[#1a2332] text-white flex flex-col h-screen flex-shrink-0 border-r border-slate-800 fixed left-0 top-0 z-50">
      {/* Logo Section */}
      <div className="px-4 h-[72px] border-b border-slate-700/50 flex items-center">
        <img src={oceanLogo} alt="OceanX AI" className="h-[51px] w-auto" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto scrollbar-none">
        {/* MAIN Section */}
        <div className="mb-5">
          <div className="px-3 mb-2 text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
            Main
          </div>
          <button
            onClick={() => onNavigate('dashboard')}
            onMouseEnter={onPlayHover}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md transition-colors text-sm mb-1 ${activeView === 'dashboard'
              ? 'bg-blue-600 text-white'
              : 'text-slate-300 hover:bg-slate-800/50'
              }`}
          >
            <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">Dashboard</span>
          </button>
          <button
            onClick={() => onNavigate('voice-chat')}
            onMouseEnter={onPlayHover}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md transition-colors text-sm ${activeView === 'voice-chat'
              ? 'bg-blue-600 text-white'
              : 'text-slate-300 hover:bg-slate-800/50'
              }`}
          >
            <MessageSquare className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">Home</span>
          </button>
        </div>

        {/* SYSTEM Section */}
        <div>
          <div className="space-y-1">
            <div className="text-xs text-slate-500 px-3.5 mb-2">SYSTEM</div>
            <button
              onClick={() => onNavigate('inventory')}
              onMouseEnter={onPlayHover}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md transition-colors text-sm ${activeView === 'inventory'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/50'
                }`}
            >
              <Package className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Inventory</span>
            </button>
            <button
              onClick={() => onNavigate('invoices')}
              onMouseEnter={onPlayHover}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md transition-colors text-sm ${activeView === 'invoices'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/50'
                }`}
            >
              <FileText className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Invoices</span>
            </button>
            <button
              onClick={() => onNavigate('payments')}
              onMouseEnter={onPlayHover}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md transition-colors text-sm ${activeView === 'payments'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/50'
                }`}
            >
              <CreditCard className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Payments</span>
            </button>
            <button
              onClick={() => onNavigate('shipments')}
              onMouseEnter={onPlayHover}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md transition-colors text-sm ${activeView === 'shipments'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/50'
                }`}
            >
              <Truck className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Shipments</span>
            </button>
            <button
              onClick={() => onNavigate('suppliers')}
              onMouseEnter={onPlayHover}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md transition-colors text-sm ${activeView === 'suppliers'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/50'
                }`}
            >
              <Building2 className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Suppliers</span>
            </button>
            <button
              onClick={() => onNavigate('customers')}
              onMouseEnter={onPlayHover}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md transition-colors text-sm ${activeView === 'customers'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800/50'
                }`}
            >
              <Users className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Customers</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Tap to Talk Section */}
      <div className="p-3 bg-[#1A2331]">
        <button
          onClick={handleTap}
          className="w-full flex flex-col items-center justify-center py-3 relative group cursor-pointer"
          aria-label="Tap to Talk"
        >
          {/* Audio Wave Animation Container */}
          <div className="relative w-16 h-16 flex items-center justify-center">
            {/* Echo Grid Waves - Expanding on Tap */}
            {(isAnimating || isListening) && [0, 1, 2, 3].map((waveIndex) => (
              <svg
                key={`echo-${waveIndex}`}
                className="absolute inset-0 w-full h-full pointer-events-none animate-echo-wave"
                viewBox="0 0 100 100"
                style={{
                  animationDelay: `${waveIndex * 0.15}s`,
                  filter: 'drop-shadow(0 0 3px rgba(20, 184, 166, 0.8))'
                }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r="20"
                  fill="none"
                  stroke="#14b8a6"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                  opacity="0"
                />
              </svg>
            ))}

            {/* Main Outer Glow Layer - Enhanced with Cyan-Aqua Palette */}
            <div className="absolute inset-0 rounded-full blur-xl animate-pulse-outer-enhanced"
              style={{
                background: 'radial-gradient(circle, rgba(53, 232, 252, 0.35) 0%, rgba(17, 136, 217, 0.25) 50%, rgba(11, 74, 151, 0.15) 100%)',
                boxShadow: '0 0 40px rgba(53, 232, 252, 0.5), 0 0 80px rgba(17, 136, 217, 0.3), 0 0 120px rgba(11, 74, 151, 0.2)',
              }}
            />

            {/* Delayed Second Circle with Cutout Effect - Cyan-Aqua */}
            <div className="absolute inset-0 rounded-full animate-delayed-cutout-ring"
              style={{
                border: '2px solid rgba(53, 232, 252, 0.7)',
                boxShadow: '0 0 20px rgba(53, 232, 252, 0.9), inset 0 0 20px rgba(17, 136, 217, 0.5)',
                filter: 'blur(0.5px)',
              }}
            />

            {/* Expanding Ring Effect - Cyan-Aqua Gradient */}
            <div className="absolute inset-0 rounded-full animate-expanding-ring"
              style={{
                background: 'radial-gradient(circle, transparent 40%, rgba(17, 136, 217, 0.35) 45%, rgba(53, 232, 252, 0.65) 50%, rgba(17, 136, 217, 0.35) 55%, transparent 60%)',
                filter: 'blur(1px)',
              }}
            />

            {/* Particle Shimmer Layer - Cyan-Aqua Rotating Highlights */}
            <div className="absolute inset-0 rounded-full animate-particle-shimmer overflow-hidden">
              <div className="absolute inset-0"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0deg, rgba(53, 232, 252, 0.5) 60deg, transparent 120deg, rgba(17, 136, 217, 0.45) 180deg, transparent 240deg, rgba(11, 74, 151, 0.4) 300deg, transparent 360deg)',
                  filter: 'blur(8px)',
                }}
              />
            </div>

            {/* Electric Plasma Ring - Multiple Layers with Cyan-Aqua Palette */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              style={{ filter: 'drop-shadow(0 0 18px rgba(53, 232, 252, 1)) drop-shadow(0 0 30px rgba(17, 136, 217, 0.7))' }}
            >
              <defs>
                {/* Cyan-Aqua gradient for energy streams */}
                <linearGradient id="energyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#35E8FC', stopOpacity: 1 }} />
                  <stop offset="50%" style={{ stopColor: '#1188D9', stopOpacity: 0.9 }} />
                  <stop offset="100%" style={{ stopColor: '#0B4A97', stopOpacity: 1 }} />
                </linearGradient>

                {/* Radial gradient for glow effect - Cyan-Aqua */}
                <radialGradient id="glowGradient">
                  <stop offset="0%" style={{ stopColor: '#35E8FC', stopOpacity: 1 }} />
                  <stop offset="70%" style={{ stopColor: '#1188D9', stopOpacity: 0.6 }} />
                  <stop offset="100%" style={{ stopColor: '#0B4A97', stopOpacity: 0 }} />
                </radialGradient>
              </defs>

              {/* Main Electric Ring - Outer (Bright Aqua) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#35E8FC"
                strokeWidth="3"
                opacity="1"
                className="animate-electric-pulse"
                style={{
                  strokeDasharray: '251',
                  strokeDashoffset: '0',
                  filter: 'drop-shadow(0 0 5px rgba(53, 232, 252, 1))'
                }}
              />

              {/* Flowing Energy Streams - Curved Paths with Cyan-Aqua */}
              {[0, 120, 240].map((offset, idx) => {
                const startAngle = offset;
                const endAngle = offset + 90;
                const radius = 40;

                const x1 = 50 + radius * Math.cos((startAngle * Math.PI) / 180);
                const y1 = 50 + radius * Math.sin((startAngle * Math.PI) / 180);
                const x2 = 50 + radius * Math.cos((endAngle * Math.PI) / 180);
                const y2 = 50 + radius * Math.sin((endAngle * Math.PI) / 180);

                const midAngle = (startAngle + endAngle) / 2;
                const controlRadius = radius + 8;
                const cx = 50 + controlRadius * Math.cos((midAngle * Math.PI) / 180);
                const cy = 50 + controlRadius * Math.sin((midAngle * Math.PI) / 180);

                return (
                  <path
                    key={`energy-${idx}`}
                    d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                    fill="none"
                    stroke="#35E8FC"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="animate-energy-flow"
                    style={{
                      animationDelay: `${idx * 0.3}s`,
                      filter: 'drop-shadow(0 0 4px rgba(53, 232, 252, 1))',
                      opacity: 0.9
                    }}
                  />
                );
              })}

              {/* Orbiting Energy Particles - Cyan-Aqua */}
              {[...Array(8)].map((_, i) => {
                const angle = (i * 360) / 8;
                const radius = 40;

                return (
                  <g key={`particle-${i}`} className="animate-orbit" style={{ transformOrigin: '50px 50px', animationDelay: `${i * 0.2}s` }}>
                    <circle
                      cx={50 + radius * Math.cos((angle * Math.PI) / 180)}
                      cy={50 + radius * Math.sin((angle * Math.PI) / 180)}
                      r="1.5"
                      fill="#35E8FC"
                      className="animate-particle-glow"
                      style={{
                        filter: 'drop-shadow(0 0 4px rgba(53, 232, 252, 1))',
                        animationDelay: `${i * 0.15}s`
                      }}
                    />
                  </g>
                );
              })}

              {/* Electric Arc Segments - Azure Shadows */}
              {[...Array(24)].map((_, i) => {
                const angle = (i * 360) / 24;
                const radius = 40;
                const x1 = 50 + radius * Math.cos((angle * Math.PI) / 180);
                const y1 = 50 + radius * Math.sin((angle * Math.PI) / 180);
                const x2 = 50 + (radius + (i % 2 === 0 ? 4 : 2)) * Math.cos((angle * Math.PI) / 180);
                const y2 = 50 + (radius + (i % 2 === 0 ? 4 : 2)) * Math.sin((angle * Math.PI) / 180);

                return (
                  <line
                    key={`arc-${i}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#1188D9"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    className="animate-electric-spark"
                    style={{
                      animationDelay: `${i * 0.08}s`,
                      opacity: 0.6 + (i % 3) * 0.15
                    }}
                  />
                );
              })}

            </svg>

            {/* Frosted Center with Geometric Reflections - Cyan-Aqua */}
            <div className="absolute w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(53, 232, 252, 0.3)',
                boxShadow: 'inset 0 0 10px rgba(53, 232, 252, 0.2), 0 0 25px rgba(53, 232, 252, 0.5)'
              }}
            >
              {/* Geometric reflection patterns - Cyan-Aqua */}
              <svg width="20" height="20" viewBox="0 0 20 20" className="absolute animate-spin-slow" style={{ opacity: 0.3 }}>
                <line x1="10" y1="0" x2="10" y2="20" stroke="#35E8FC" strokeWidth="0.5" />
                <line x1="0" y1="10" x2="20" y2="10" stroke="#35E8FC" strokeWidth="0.5" />
                <line x1="3" y1="3" x2="17" y2="17" stroke="#1188D9" strokeWidth="0.5" />
                <line x1="17" y1="3" x2="3" y2="17" stroke="#1188D9" strokeWidth="0.5" />
              </svg>
            </div>

            {/* Center Energy Core - Bright Aqua */}
            <div className="absolute w-4 h-4 rounded-full animate-core-pulse"
              style={{
                background: 'radial-gradient(circle, rgba(53, 232, 252, 0.9) 0%, rgba(17, 136, 217, 0.7) 100%)',
                filter: 'blur(2px)',
                boxShadow: '0 0 25px rgba(53, 232, 252, 1), 0 0 45px rgba(17, 136, 217, 0.8), 0 0 60px rgba(11, 74, 151, 0.5)'
              }}
            />

            {/* Center Bright Dot */}
            <div className="absolute w-2 h-2 bg-white rounded-full animate-pulse-bright"
              style={{ filter: 'blur(0.5px)' }}
            />
          </div>

          {/* Enhanced Animated Typography - Tap to Talk / Listening now */}
          <div className="mt-2 relative">
            <span
              className="relative inline-block transition-all duration-300 ease-out text-xs"
              style={{
                fontSize: '0.8em',
                backgroundImage: (isAnimating || isListening)
                  ? 'linear-gradient(90deg, #35E8FC 0%, #1188D9 50%, #35E8FC 100%)'
                  : 'linear-gradient(90deg, #94a3b8 0%, #cbd5e1 50%, #94a3b8 100%)',
                backgroundSize: (isAnimating || isListening) ? '200% 100%' : '100% 100%',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.05em',
                textShadow: (isAnimating || isListening)
                  ? '0 0 20px rgba(53, 232, 252, 0.6), 0 0 40px rgba(17, 136, 217, 0.4)'
                  : 'none',
                animation: (isAnimating || isListening) ? 'gradientShift 2s ease-in-out infinite' : 'none',
                filter: (isAnimating || isListening) ? 'drop-shadow(0 0 8px rgba(53, 232, 252, 0.8))' : 'none',
                transform: (isAnimating || isListening) ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              {(isAnimating || isListening) ? 'Listening now' : 'Tap to Talk'}
            </span>
          </div>
        </button>
      </div>

      {/* Account Section */}
      <div className="p-3 border-t border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
            OA
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs truncate leading-tight">OceanAI</div>
            <div className="text-[10px] text-slate-400 truncate leading-tight">Admin Account</div>
          </div>
        </div>
      </div>
    </aside>
  );
}