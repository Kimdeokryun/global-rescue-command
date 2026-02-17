import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Map from '../components/Map';
import HUD from '../components/HUD';
import PaymentModal from '../components/PaymentModal';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';

export default function Dashboard() {
    const { user } = useAuth();
    const [missions, setMissions] = useState([]);
    const [credits, setCredits] = useState(1000);
    const [showPaymentModal, setShowPaymentModal] = useState(false);

    useEffect(() => {
        const q = query(collection(db, "missions"), orderBy("time", "desc"), limit(50));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const missionsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setMissions(missionsData);
        }, (error) => {
            console.error("Error fetching missions:", error);
        });

        return () => unsubscribe();
    }, []);

    const handleDispatch = (mission) => {
        if (credits >= 100) {
            setCredits(prev => prev - 100);
            // Alert logic here
        } else {
            // Trigger Payment Modal instead of alert
            setShowPaymentModal(true);
        }
    };

    // Allow HUD to trigger payment modal explicitly
    // We'll need to pass a handler to HUD
    // Since HUD doesn't have a dedicated "Open Store" button yet, we can assume the "Profile" or "Resources" click might do it
    // For now, let's keep it simple: Map dispatch triggers it if low funds.

    return (
        <div className="relative h-screen w-screen overflow-hidden bg-slate-900">
            <Map missions={missions} onDispatch={handleDispatch} />

            {/* Pass setShowPaymentModal to HUD if we implement a "Add Credits" button there */}
            <HUD user={user} credits={credits} onAddCredits={() => setShowPaymentModal(true)} />

            {showPaymentModal && <PaymentModal onClose={() => setShowPaymentModal(false)} />}
        </div>
    );
}
