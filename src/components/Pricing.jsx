import { Check, X } from 'lucide-react';

const tiers = [
    {
        name: 'Cadet',
        id: 'tier-free',
        href: '#',
        priceMonthly: '$0',
        description: 'Basic access to the global monitoring network.',
        features: ['Real-time Earthquake Map', 'Basic Mission Access', 'Community Leaderboard', 'Standard Support'],
        mostPopular: false,
    },
    {
        name: 'Commander',
        id: 'tier-commander',
        href: '#',
        priceMonthly: '$10',
        description: 'One-time purchase. Enhanced tactical capabilities.',
        features: ['All Cadet features', 'Extra Forward Operating Base', 'Rapid Response Units', 'Priority Mission Dispatch', 'Commander Badge'],
        mostPopular: true,
    },
    {
        name: 'Alert Pro',
        id: 'tier-alert-pro',
        href: '#',
        priceMonthly: '$3',
        frequency: '/month',
        description: 'Critical utility for real-world safety.',
        features: ['All Commander features', '24/7 SMS & Email Alerts', 'Zero-Latency Notifications', 'Family Safety Check-in', 'Custom Alert Thresholds'],
        mostPopular: false,
    },
];

export default function Pricing() {
    return (
        <div className="bg-slate-900 py-24 sm:py-32" id="pricing">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-green-500">Pricing</h2>
                    <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        Choose Your Clearance Level
                    </p>
                </div>
                <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-300">
                    Support the platform and gain tactical advantages, or secure peace of mind with our real-world alert system.
                </p>
                <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {tiers.map((tier, tierIdx) => (
                        <div
                            key={tier.id}
                            className={`flex flex-col justify-between rounded-3xl p-8 ring-1 ring-gray-700 xl:p-10 ${tier.mostPopular ? 'bg-slate-800 ring-2 ring-green-500' : 'bg-slate-900/50'
                                }`}
                        >
                            <div>
                                <div className="flex items-center justify-between gap-x-4">
                                    <h3 id={tier.id} className="text-lg font-semibold leading-8 text-white">
                                        {tier.name}
                                    </h3>
                                    {tier.mostPopular && (
                                        <span className="rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-semibold leading-5 text-green-400">
                                            Most Popular
                                        </span>
                                    )}
                                </div>
                                <p className="mt-4 text-sm leading-6 text-gray-300">{tier.description}</p>
                                <p className="mt-6 flex items-baseline gap-x-1">
                                    <span className="text-4xl font-bold tracking-tight text-white">{tier.priceMonthly}</span>
                                    {tier.frequency && <span className="text-sm font-semibold leading-6 text-gray-300">{tier.frequency}</span>}
                                </p>
                                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-300">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex gap-x-3">
                                            <Check className="h-6 w-5 flex-none text-green-500" aria-hidden="true" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <a
                                href={tier.href}
                                aria-describedby={tier.id}
                                className={`mt-8 block rounded-md px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${tier.mostPopular
                                        ? 'bg-green-600 text-white shadow-sm hover:bg-green-500 focus-visible:outline-green-600'
                                        : 'bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white'
                                    }`}
                            >
                                Buy plan
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
