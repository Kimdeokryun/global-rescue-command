import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { Shield, Users, DollarSign, Activity } from 'lucide-react';
import { Navigate } from 'react-router-dom';

export default function AdminDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({ users: 0, revenue: 0, missions: 0 });
    const [usersList, setUsersList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(null);

    useEffect(() => {
        checkAdminStatus();
    }, [user]);

    const checkAdminStatus = async () => {
        if (!user) return;
        // In a real app, we'd check a custom claim or firestore doc. 
        // For this MVP, we'll allow access if the email matches the dev email or if an admin doc exists.
        // We will assume the user has configured themselves.
        // For now, let's just fetch everything and handle errors if permission denied.
        fetchData();
    };

    const fetchData = async () => {
        try {
            const usersSnap = await getDocs(collection(db, "users"));
            const missionsSnap = await getDocs(collection(db, "missions"));

            let totalRevenue = 0;
            const users = [];

            usersSnap.forEach(doc => {
                const data = doc.data();
                users.push({ id: doc.id, ...data });
                // specific logic to calculate revenue if we stored transactions
            });

            setStats({
                users: usersSnap.size,
                revenue: usersSnap.size * 10, // Mock revenue calculation
                missions: missionsSnap.size
            });
            setUsersList(users);
            setIsAdmin(true);
        } catch (error) {
            console.error("Admin Access Denied", error);
            setIsAdmin(false);
        } finally {
            setLoading(false);
        }
    };

    const grantCredits = async (userId) => {
        const amount = prompt("Enter credit amount to add:");
        if (!amount) return;

        try {
            // In a real app, this should be a cloud function to ensure transactional integrity
            // Here we just update the doc directly for MVP
            const u = usersList.find(user => user.id === userId);
            const userRef = doc(db, "users", userId);
            await setDoc(userRef, {
                credits: (u.credits || 0) + parseInt(amount)
            }, { merge: true });

            fetchData();
            alert(`Granted ${amount} credits to ${u.email}`);
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div className="p-10 text-white">Verifying Clearance...</div>;
    if (isAdmin === false) return <Navigate to="/dashboard" />;

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8 font-mono">
            <header className="mb-8 flex justify-between items-center border-b border-slate-800 pb-4">
                <h1 className="text-2xl font-bold text-green-500 flex items-center gap-2">
                    <Shield className="h-6 w-6" /> OVERWATCH COMMAND
                </h1>
                <div className="text-xs text-slate-500">ADMINISTRATOR: {user?.email}</div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                    <div className="flex items-center gap-3 text-slate-400 mb-2">
                        <Users className="h-5 w-5" /> Total Operatives
                    </div>
                    <div className="text-3xl font-bold">{stats.users}</div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                    <div className="flex items-center gap-3 text-slate-400 mb-2">
                        <DollarSign className="h-5 w-5" /> Est. Revenue
                    </div>
                    <div className="text-3xl font-bold text-green-500">${stats.revenue.toLocaleString()}</div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                    <div className="flex items-center gap-3 text-slate-400 mb-2">
                        <Activity className="h-5 w-5" /> Missions Logged
                    </div>
                    <div className="text-3xl font-bold text-amber-500">{stats.missions}</div>
                </div>
            </div>

            {/* User Roster */}
            <h2 className="text-xl font-bold mb-4 text-slate-300">Active Roster</h2>
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-800 text-slate-400 uppercase">
                        <tr>
                            <th className="p-4">Agent ID</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Credits</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {usersList.map(u => (
                            <tr key={u.id} className="hover:bg-slate-800/50">
                                <td className="p-4 font-mono text-slate-500">{u.id.substring(0, 8)}...</td>
                                <td className="p-4">{u.email}</td>
                                <td className="p-4 text-amber-500">{u.credits || 0} CR</td>
                                <td className="p-4">
                                    <button onClick={() => grantCredits(u.id)} className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-600 px-3 py-1 rounded">
                                        Grant Credits
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
