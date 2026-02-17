import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe, ShieldAlert } from 'lucide-react';

export default function Hero() {
    const { user, login } = useAuth();
    const navigate = useNavigate();

    const handleCTA = () => {
        if (user) {
            navigate('/dashboard');
        } else {
            login();
        }
    };

    return (
        <div className="relative overflow-hidden bg-slate-900 py-24 sm:py-32">
            {/* Background decoration */}
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:16px_16px]"></div>
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                            Real-time Data.<br />
                            <span className="text-green-500">Real-time Strategy.</span>
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-300">
                            Transform live USGS earthquake data into tactical missions.
                            Build your base, deploy rescue teams, and respond to global crises as they happen.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <button
                                onClick={handleCTA}
                                className="rounded-md bg-green-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 flex items-center gap-2 transition-all"
                            >
                                {user ? 'Enter Situation Room' : 'Start Your Mission'} <ArrowRight className="h-4 w-4" />
                            </button>
                            <a href="#pricing" className="text-sm font-semibold leading-6 text-white hover:text-green-400 transition-colors">
                                View Intelligence Report <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Feature Grid */}
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        <div className="flex flex-col items-center text-center">
                            <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-white">
                                <Globe className="h-5 w-5 flex-none text-green-500" />
                                Live USGS Data Feed
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400">
                                <p className="flex-auto">Connected directly to United States Geological Survey sensors. Validated seismic events trigger in-game missions instantly.</p>
                            </dd>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-white">
                                <ShieldAlert className="h-5 w-5 flex-none text-red-500" />
                                Life-Saving Alerts
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400">
                                <p className="flex-auto">Upgrade to Alert Pro for SMS & Email notifications on significant seismic activity near your loved ones.</p>
                            </dd>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-white">
                                <Activity className="h-5 w-5 flex-none text-blue-500" />
                                Strategic Command
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400">
                                <p className="flex-auto">Manage resources, build forward operating bases, and climb the leaderboards by responding efficiently to disasters.</p>
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    );
}

// Helper icon import
import { Activity } from 'lucide-react';
