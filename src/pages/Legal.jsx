import Navbar from '../components/Navbar';

export default function Legal() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-300 font-sans">
            <Navbar />
            <div className="max-w-3xl mx-auto py-20 px-6">
                <h1 className="text-3xl font-bold text-white mb-8">Legal Protocols</h1>

                <section className="mb-12">
                    <h2 className="text-xl font-bold text-green-500 mb-4">Terms of Service</h2>
                    <p className="mb-4">By accessing the Global Rescue Command (GRC) interface, you agree to comply with all operational protocols.</p>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-slate-400">
                        <li>GRC is a simulation and utility tool. It does not replace official government emergency broadcasts.</li>
                        <li>"Credits" are virtual tokens for the simulation and have no real-world monetary value outside the platform.</li>
                        <li>Misuse of the "Alert Pro" system for spamming or false reporting will result in immediate termination.</li>
                    </ul>
                </section>

                <section className="mb-12">
                    <h2 className="text-xl font-bold text-green-500 mb-4">Privacy Policy</h2>
                    <p className="mb-4">Operational security (OPSEC) is paramount. We protect your data as follows:</p>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-slate-400">
                        <li>**Data Collection**: We collect your email and location data (if permitted) solely for the purpose of the simulation and alert services.</li>
                        <li>**Third Parties**: Payments are processed securely via PayPal. We do not store financial details.</li>
                        <li>**Account Deletion**: You may request full erasure of your personnel file at any time via the Command Dashboard.</li>
                    </ul>
                </section>

                <footer className="text-xs text-slate-600 border-t border-slate-800 pt-8">
                    &copy; 2026 Global Rescue Command. All Rights Reserved.
                </footer>
            </div>
        </div>
    );
}
