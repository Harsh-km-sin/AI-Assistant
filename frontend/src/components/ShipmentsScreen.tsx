import { Search, Ship, Plane, ChevronRight, Mic, Send, Plus } from 'lucide-react';

export function ShipmentsScreen() {
  const shipments = [
    {
      supplier: 'Dei Ching Exporters – Hong Kong',
      departureDate: '23 Jun 24',
      transportType: 'ship',
      invoices: 21,
      destination: 'ShipBob Warehouse – USA',
      estimatedArrival: 'NA'
    },
    {
      supplier: 'Dei Ching Exporters – Hong Kong',
      departureDate: '25 Jun 24',
      transportType: 'plane',
      invoices: 21,
      destination: 'ShipBob Warehouse – USA',
      estimatedArrival: '2 Jul 24'
    },
    {
      supplier: 'Dei Ching Exporters – Hong Kong',
      departureDate: '28 Jun 24',
      transportType: 'ship',
      invoices: 21,
      destination: 'ShipBob Warehouse – USA',
      estimatedArrival: '15 Jul 24'
    },
    {
      supplier: 'Dei Ching Exporters – Hong Kong',
      departureDate: '1 Jul 24',
      transportType: 'plane',
      invoices: 21,
      destination: 'ShipBob Warehouse – USA',
      estimatedArrival: '5 Jul 24'
    }
  ];

  return (
    <div className="flex-1 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}

        {/* Hero Section */}
        <div className="text-center mb-8">
          {/* Voice Query Input Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="relative flex items-center gap-3 bg-white rounded-2xl px-5 py-4 shadow-lg border border-slate-200 w-full">
              <button className="flex-shrink-0 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                <Plus className="w-5 h-5 text-slate-400" />
              </button>
              
              <input
                type="text"
                placeholder="Show me my incoming shipments this week"
                className="flex-1 bg-transparent border-none outline-none text-slate-700 placeholder:text-slate-400"
              />
              
              <button className="flex-shrink-0 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                <Mic className="w-5 h-5 text-slate-400" />
              </button>
              
              <button className="flex-shrink-0 w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors shadow-md">
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Ship className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-slate-500 text-xs">Sea Freight</div>
                <div className="text-slate-800">32 Active</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center">
                <Plane className="w-5 h-5 text-sky-600" />
              </div>
              <div>
                <div className="text-slate-500 text-xs">Air Freight</div>
                <div className="text-slate-800">19 Active</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="text-slate-500 text-xs">Arriving This Week</div>
                <div className="text-slate-800">12 Shipments</div>
              </div>
            </div>
          </div>
        </div>

        {/* Active Shipments Section */}
        <div className="mb-6">
          <h2 className="text-slate-800">
            24 Active Shipments
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Shipment Cards */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-slate-800">
                Active Shipments (51)
              </h3>
              
              <div className="flex items-center gap-3">
                {/* Search Input */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                {/* Filter Dropdown */}
                <select className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>All Shipments</option>
                  <option>Sea Freight</option>
                  <option>Air Freight</option>
                  <option>Pending</option>
                  <option>In Transit</option>
                </select>
              </div>
            </div>

            {/* Shipment Cards */}
            <div className="space-y-3">
              {shipments.map((shipment, index) => (
                <div key={index} className="border border-slate-200 rounded-lg p-4 hover:border-blue-300 transition-colors relative overflow-hidden">
                  {/* Blue highlight line at top */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-blue-600" />
                  
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* Supplier */}
                      <div className="flex items-center gap-2 mb-2">
                        {shipment.transportType === 'ship' ? (
                          <Ship className="w-4 h-4 text-slate-400" />
                        ) : (
                          <Plane className="w-4 h-4 text-slate-400" />
                        )}
                        <span className="text-sm text-slate-700">
                          {shipment.supplier}
                        </span>
                      </div>
                      
                      {/* Departure Date */}
                      <div className="text-sm text-slate-500 mb-2">
                        Dep. date – {shipment.departureDate}
                      </div>
                      
                      {/* Invoices Link */}
                      <button className="text-sm text-blue-600 hover:text-blue-700 hover:underline">
                        {shipment.invoices} Invoices
                      </button>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="text-right">
                        {/* Destination */}
                        <div className="text-sm text-slate-700 mb-2">
                          {shipment.destination}
                        </div>
                        
                        {/* Estimated Arrival */}
                        <div className="text-sm text-slate-500">
                          Est. arrival – {shipment.estimatedArrival}
                        </div>
                      </div>
                      
                      {/* Expand Arrow */}
                      <button className="p-1 hover:bg-slate-100 rounded transition-colors">
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Map Visualization */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative overflow-hidden">
            <div className="relative w-full h-full min-h-[500px] bg-gradient-to-br from-slate-50 via-blue-50/20 to-slate-50 rounded-xl overflow-hidden border border-slate-100 shadow-inner">
              {/* Ambient light overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent pointer-events-none"></div>
              
              {/* Simplified world map background */}
              <svg className="w-full h-full" viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Simplified world continents in light grey with subtle shadow */}
                <path d="M 100 150 Q 150 120, 200 130 L 250 140 L 280 160 L 260 200 L 220 210 L 180 200 L 150 180 Z" fill="#cbd5e1" opacity="0.35" filter="drop-shadow(0 1px 2px rgba(0,0,0,0.05))" />
                <path d="M 300 180 L 350 170 L 400 190 L 420 220 L 400 260 L 360 280 L 320 270 L 290 240 Z" fill="#cbd5e1" opacity="0.35" filter="drop-shadow(0 1px 2px rgba(0,0,0,0.05))" />
                <path d="M 450 200 Q 500 180, 550 190 L 600 210 L 620 240 L 600 280 L 550 290 L 500 280 L 460 250 Z" fill="#cbd5e1" opacity="0.35" filter="drop-shadow(0 1px 2px rgba(0,0,0,0.05))" />
                <path d="M 150 280 L 200 270 L 250 290 L 270 330 L 240 370 L 190 380 L 150 360 Z" fill="#cbd5e1" opacity="0.35" filter="drop-shadow(0 1px 2px rgba(0,0,0,0.05))" />
                
                {/* Shipping route - curved blue line with gradient */}
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#60a5fa" stopOpacity="1" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                <path 
                  d="M 600 250 Q 500 180, 400 200 Q 300 220, 200 240" 
                  stroke="url(#routeGradient)" 
                  strokeWidth="3.5" 
                  fill="none"
                  strokeDasharray="10,5"
                  opacity="1"
                  filter="url(#glow)"
                >
                  <animate attributeName="stroke-dashoffset" from="0" to="15" dur="1.5s" repeatCount="indefinite" />
                </path>
                
                {/* Origin marker - Hong Kong with pulsing animation */}
                <circle cx="600" cy="250" r="10" fill="#3b82f6" />
                <circle cx="600" cy="250" r="16" fill="#3b82f6" opacity="0.3">
                  <animate attributeName="r" values="16;22;16" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="600" cy="250" r="6" fill="white" opacity="0.8" />
                
                {/* Destination marker - USA with pulsing animation */}
                <circle cx="200" cy="240" r="10" fill="#3b82f6" />
                <circle cx="200" cy="240" r="16" fill="#3b82f6" opacity="0.3">
                  <animate attributeName="r" values="16;22;16" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="200" cy="240" r="6" fill="white" opacity="0.8" />
                
                {/* Transport icons along route - enhanced */}
                <g transform="translate(400, 195)">
                  <circle cx="0" cy="0" r="18" fill="white" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.1))" />
                  <circle cx="0" cy="0" r="18" stroke="#3b82f6" strokeWidth="2.5" fill="none" />
                  <circle cx="0" cy="0" r="22" stroke="#3b82f6" strokeWidth="1" fill="none" opacity="0.2">
                    <animate attributeName="r" values="22;26;22" dur="2.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.2;0;0.2" dur="2.5s" repeatCount="indefinite" />
                  </circle>
                </g>
                
                <g transform="translate(500, 175)">
                  <circle cx="0" cy="0" r="18" fill="white" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.1))" />
                  <circle cx="0" cy="0" r="18" stroke="#3b82f6" strokeWidth="2.5" fill="none" />
                  <circle cx="0" cy="0" r="22" stroke="#3b82f6" strokeWidth="1" fill="none" opacity="0.2">
                    <animate attributeName="r" values="22;26;22" dur="2.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.2;0;0.2" dur="2.5s" repeatCount="indefinite" />
                  </circle>
                </g>
              </svg>
              
              {/* Enhanced Label tooltips with icons and depth */}
              <div className="absolute transition-all duration-300 hover:scale-105 hover:z-10" style={{ top: '45%', right: '20%' }}>
                <div className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl shadow-lg border border-slate-200 text-xs hover:shadow-xl transition-all duration-200 relative overflow-hidden">
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-transparent pointer-events-none"></div>
                  
                  <div className="relative flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-sm">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="text-slate-800 font-medium mb-0.5">Dei Ching Exporters</div>
                      <div className="text-slate-500 text-[10px] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        Hong Kong, China
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute transition-all duration-300 hover:scale-105 hover:z-10" style={{ top: '42%', left: '18%' }}>
                <div className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl shadow-lg border border-slate-200 text-xs hover:shadow-xl transition-all duration-200 relative overflow-hidden">
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent pointer-events-none"></div>
                  
                  <div className="relative flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-sm">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <div className="text-slate-800 font-medium mb-0.5">ShipBob Warehouse</div>
                      <div className="text-slate-500 text-[10px] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        California, USA
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Transport type indicators with depth and interaction */}
              <div className="absolute group cursor-pointer transition-all duration-300 hover:scale-110" style={{ top: '36%', left: '48%' }}>
                <div className="relative">
                  {/* Outer glow ring */}
                  <div className="absolute inset-0 bg-blue-400 rounded-full blur-md opacity-50 group-hover:opacity-70 transition-opacity"></div>
                  
                  {/* Main badge */}
                  <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-full shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <Ship className="w-5 h-5 text-white relative z-10" />
                  </div>
                  
                  {/* Tooltip on hover */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <div className="bg-slate-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap shadow-lg">
                      Sea Freight
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-4 border-transparent border-b-slate-900"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute group cursor-pointer transition-all duration-300 hover:scale-110" style={{ top: '32%', right: '35%' }}>
                <div className="relative">
                  {/* Outer glow ring */}
                  <div className="absolute inset-0 bg-sky-400 rounded-full blur-md opacity-50 group-hover:opacity-70 transition-opacity"></div>
                  
                  {/* Main badge */}
                  <div className="relative bg-gradient-to-br from-sky-500 to-sky-600 p-3 rounded-full shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <Plane className="w-5 h-5 text-white relative z-10" />
                  </div>
                  
                  {/* Tooltip on hover */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <div className="bg-slate-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap shadow-lg">
                      Air Freight
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-4 border-transparent border-b-slate-900"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}