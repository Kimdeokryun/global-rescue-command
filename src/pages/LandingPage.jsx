import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Pricing from '../components/Pricing';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-slate-900">
            <Navbar />
            <Hero />
            <Pricing />
            {/* Footer can go here */}
            <footer className="bg-slate-950 py-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <p className="text-center text-xs leading-5 text-gray-500">&copy; 2024 Global Rescue Command. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
