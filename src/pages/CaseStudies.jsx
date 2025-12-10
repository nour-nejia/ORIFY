import { motion } from 'framer-motion';
import { Building2, TrendingUp, Users, Clock, CheckCircle } from 'lucide-react';

export default function CaseStudies() {
    const caseStudies = [
        {
            id: 1,
            title: 'Manufacturing Optimization',
            company: 'TechCorp Industries',
            industry: 'Manufacturing',
            icon: Building2,
            challenge: 'TechCorp needed to optimize their production line to maximize profit while managing limited resources across multiple product lines.',
            solution: 'Implemented the Production Optimizer to allocate steel, plastic, and labor hours efficiently across three widget types.',
            results: [
                '35% increase in profit margins',
                '20% reduction in resource waste',
                'Optimized production of 3 product lines',
                'ROI achieved in 2 months'
            ],
            metrics: {
                profit: '+35%',
                efficiency: '+20%',
                time: '2 months'
            },
            color: 'blue'
        },
        {
            id: 2,
            title: 'Emergency Evacuation Planning',
            company: 'City of Metropolis',
            industry: 'Public Safety',
            icon: TrendingUp,
            challenge: 'The city needed an efficient evacuation plan for emergency scenarios, minimizing evacuation time while maximizing the number of people evacuated.',
            solution: 'Deployed the Evacuation Solver to optimize flow through the city\'s road network, considering capacity constraints and time factors.',
            results: [
                '40% faster evacuation times',
                '100% population coverage',
                'Identified critical bottlenecks',
                'Improved emergency response'
            ],
            metrics: {
                speed: '+40%',
                coverage: '100%',
                safety: 'A+'
            },
            color: 'green'
        },
        {
            id: 3,
            title: 'Hospital Staff Scheduling',
            company: 'Central Medical Center',
            industry: 'Healthcare',
            icon: Users,
            challenge: 'The hospital struggled with staff scheduling, leading to overstaffing during quiet periods and understaffing during peak hours.',
            solution: 'Utilized the Shift Scheduling solver to optimize nurse assignments across day and night shifts, considering skills and availability.',
            results: [
                '25% reduction in labor costs',
                '90% employee satisfaction',
                'Zero understaffing incidents',
                'Improved patient care quality'
            ],
            metrics: {
                cost: '-25%',
                satisfaction: '90%',
                coverage: '100%'
            },
            color: 'purple'
        },
        {
            id: 4,
            title: 'Military Mission Planning',
            company: 'Defense Operations Command',
            industry: 'Defense',
            icon: Clock,
            challenge: 'Coordinating multiple missions with limited resources (troops, vehicles, aircraft) while respecting strict deadlines and priorities.',
            solution: 'Implemented Mission Scheduling to optimize task assignments, ensuring high-priority missions were completed within deadlines.',
            results: [
                '95% mission success rate',
                'Optimal resource utilization',
                'Zero deadline violations',
                'Enhanced operational efficiency'
            ],
            metrics: {
                success: '95%',
                efficiency: '+30%',
                deadlines: '0 missed'
            },
            color: 'sky'
        }
    ];

    const getColorClasses = (color) => {
        const colors = {
            blue: 'from-blue-400 to-cyan-400',
            green: 'from-green-400 to-teal-400',
            purple: 'from-purple-400 to-pink-400',
            sky: 'from-sky-400 to-blue-400'
        };
        return colors[color] || colors.blue;
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-400">
                    Case Studies
                </h1>
                <p className="text-xl text-text/70 max-w-2xl mx-auto">
                    Real-world success stories from organizations using ORIFY
                </p>
            </motion.div>

            {/* Case Studies */}
            <div className="space-y-8">
                {caseStudies.map((study, idx) => {
                    const Icon = study.icon;
                    return (
                        <motion.div
                            key={study.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + idx * 0.1 }}
                            className="glass-card p-8 space-y-6"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex items-start gap-4">
                                    <div className={`p-4 rounded-xl bg-gradient-to-br ${getColorClasses(study.color)} bg-opacity-20`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-2">{study.title}</h2>
                                        <p className="text-accent font-semibold">{study.company}</p>
                                        <p className="text-text/50 text-sm">{study.industry}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-white mb-2">Challenge</h3>
                                        <p className="text-text/70">{study.challenge}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-white mb-2">Solution</h3>
                                        <p className="text-text/70">{study.solution}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-white mb-3">Results</h3>
                                        <ul className="space-y-2">
                                            {study.results.map((result, resultIdx) => (
                                                <li key={resultIdx} className="flex items-start gap-2">
                                                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                                    <span className="text-text/70">{result}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                                {Object.entries(study.metrics).map(([key, value]) => (
                                    <div key={key} className="text-center">
                                        <p className={`text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${getColorClasses(study.color)}`}>
                                            {value}
                                        </p>
                                        <p className="text-sm text-text/50 capitalize mt-1">{key}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* CTA */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="glass-card p-8 text-center">
                <h2 className="text-2xl font-bold text-white mb-4">Ready to Optimize Your Operations?</h2>
                <p className="text-text/70 mb-6 max-w-2xl mx-auto">
                    Join these successful organizations and start solving your optimization challenges today.
                </p>
                <a
                    href="/problems"
                    className="inline-block px-8 py-3 bg-gradient-to-r from-accent to-blue-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-accent/50 transition-all"
                >
                    Get Started
                </a>
            </motion.div>
        </div>
    );
}
