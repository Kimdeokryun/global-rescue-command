import { PayPalButtons } from "@paypal/react-paypal-js";
import { X, Shield, Zap } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function PaymentModal({ onClose }) {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('credits'); // 'credits' or 'subscription'

    const handleApprove = async (data, actions) => {
        // Optimistic UI update or wait for webhook
        alert("Payment Successful! Credits are being deployed.");
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">

                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-slate-700 bg-slate-800/50">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Shield className="h-5 w-5 text-green-500" />
                        Armory Requistion
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-700">
                    <button
                        onClick={() => setActiveTab('credits')}
                        className={`flex-1 py-3 text-sm font-bold transition-colors ${activeTab === 'credits' ? 'bg-slate-800 text-green-500 border-b-2 border-green-500' : 'text-slate-400 hover:bg-slate-800/50'}`}
                    >
                        COMMANDER CREDITS
                    </button>
                    <button
                        onClick={() => setActiveTab('subscription')}
                        className={`flex-1 py-3 text-sm font-bold transition-colors ${activeTab === 'subscription' ? 'bg-slate-800 text-amber-500 border-b-2 border-amber-500' : 'text-slate-400 hover:bg-slate-800/50'}`}
                    >
                        ALERT PRO STATUS
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    {activeTab === 'credits' ? (
                        <div className="space-y-4">
                            <div className="text-center">
                                <div className="text-4xl font-mono font-bold text-white mb-1">100 CR</div>
                                <div className="text-green-500 font-bold">$10.00 USD</div>
                                <p className="text-xs text-slate-400 mt-2">Instant deployment of assets. Unlocks 'Commander' badge.</p>
                            </div>

                            <div className="mt-6">
                                <PayPalButtons
                                    style={{ layout: "vertical", color: "gold", shape: "rect", label: "pay" }}
                                    createOrder={(data, actions) => {
                                        return actions.order.create({
                                            purchase_units: [{
                                                description: "Commander Pack (100 Credits)",
                                                custom_id: user?.uid, // Send User ID for webhook fulfillment
                                                amount: { value: "10.00" }
                                            }]
                                        });
                                    }}
                                    onApprove={handleApprove}
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="text-center">
                                <Zap className="h-12 w-12 text-amber-500 mx-auto mb-2" />
                                <h3 className="text-lg font-bold text-white">Alert Pro Access</h3>
                                <div className="text-amber-500 font-bold text-2xl my-2">$3.00 / mo</div>
                                <ul className="text-xs text-left space-y-2 bg-slate-800 p-3 rounded text-slate-300">
                                    <li>• SMS Real-time Alerts</li>
                                    <li>• Family Safety Check-in</li>
                                    <li>• Priority Server Access</li>
                                </ul>
                            </div>

                            <div className="mt-6">
                                <PayPalButtons
                                    style={{ layout: "vertical", color: "blue", shape: "rect", label: "subscribe" }}
                                    createSubscription={(data, actions) => {
                                        return actions.subscription.create({
                                            plan_id: "P-5NL52670C21849342NGKHNYQ", // Alert Pro Monthly (Sandbox)
                                            custom_id: user?.uid
                                        });
                                    }}
                                    onApprove={(data, actions) => {
                                        alert("Subscription Active! Welcome to Alert Pro.");
                                        onClose();
                                    }}
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="bg-slate-950 p-3 text-center">
                    <p className="text-[10px] text-slate-600">Transactions Secured by PayPal. Non-refundable.</p>
                </div>

            </div>
        </div>
    );
}
