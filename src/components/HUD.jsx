import { Activity, Radio, Target, User, PlusCircle } from 'lucide-react';

export default function HUD({ user, credits, onAddCredits }) {
    return (
        <div className="absolute inset-x-0 inset-y-0 pointer-events-none z-10 flex flex-col justify-between p-4">
            {/* Top Bar: Status & Ticker */}
            <div className="flex justify-between items-start pointer-events-auto">
                <div className="bg-slate-900/90 border border-slate-700 p-2 rounded-lg backdrop-blur-sm min-w-[200px]">
                    <div className="flex items-center gap-2 text-green-500 mb-1">
                        <Activity className="h-4 w-4 animate-pulse" />
                        <span className="text-xs font-bold tracking-widest">SYSTEM ONLINE</span>
                    </div>
                    <div className="text-xs text-slate-400">DEFCON 5 // NO ACTIVE THREATS</div>
                </div>

                {/* News Ticker Placeholder */}
                <div className="flex-1 mx-4 overflow-hidden bg-slate-900/80 border-y border-slate-700 h-8 flex items-center">
                    <div className="whitespace-nowrap animate-marquee text-xs text-green-400 font-mono">
               >>> CONNECTED TO USGS SEISMIC NETWORK ... AWAITING DATA STREAM ... GLOBAL SCAN IN PROGRESS ... MONITORING PACIFIC RIM ...
                    </div>
                </div>

                <div className="bg-slate-900/90 border border-slate-700 p-2 rounded-lg backdrop-blur-sm min-w-[150px] text-right">
                    <div className="text-xs text-slate-400">COMMANDER</div>
                    <div className="font-bold text-white">{user?.displayName || 'Unknown Agent'}</div>
                    <div className="text-xs text-amber-500 font-mono">{user?.email}</div>
                </div>
            </div>

            {/* Bottom Bar: Controls */}
            <div className="flex justify-between items-end pointer-events-auto">

                {/* Resources */}
                <div className="bg-slate-900/90 border border-slate-700 p-4 rounded-lg backdrop-blur-sm flex flex-col gap-2 relative group cursor-pointer" onClick={onAddCredits}>
                    <div className="text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        Resources
                        <PlusCircle className="h-3 w-3 text-green-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="text-2xl font-bold text-amber-400 font-mono">{credits?.toLocaleString() || 0} CR</div>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-green-600 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ADD FUNDS
                    </div>
                </div>

                {/* Action Panel */}
                <div className="flex gap-2">
                    <button className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white p-3 rounded-lg flex flex-col items-center gap-1 transition-colors group">
                        <Target className="h-6 w-6 text-red-500 group-hover:text-red-400" />
                        <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-white">Scan Map</span>
                    </button>
                    <button className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white p-3 rounded-lg flex flex-col items-center gap-1 transition-colors group">
                        <Radio className="h-6 w-6 text-green-500 group-hover:text-green-400" />
                        <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-white">Comms</span>
                    </button>
                    <button className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white p-3 rounded-lg flex flex-col items-center gap-1 transition-colors group">
                        <User className="h-6 w-6 text-blue-500 group-hover:text-blue-400" />
                        <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-white">Profile</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
