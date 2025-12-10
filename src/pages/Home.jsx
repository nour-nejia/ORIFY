import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { ArrowRight, Factory, Truck, Calendar, Clock, Network, Users } from 'lucide-react';

const solvers = [
    {
        id: 'production',
        title: 'Production',
        description: 'Optimize resource allocation to maximize profit under constraints.',
        icon: Factory,
        path: '/solver/production',
        color: 'text-blue-400'
    },
    {
        id: 'transport',
        title: 'People Evacuation',
        description: 'Maximize evacuation flow during emergency scenarios while respecting time and capacity constraints.',
        icon: Users,
        path: '/solver/evacuation',
        color: 'text-green-400'
    },
    {
        id: 'shift',
        title: 'Shift Scheduling',
        description: 'Optimize staff hiring and scheduling to minimize costs while meeting demand.',
        icon: Calendar,
        path: '/solver/shift-scheduling',
        color: 'text-purple-400'
    },
    {
        id: 'job',
        title: 'Mission Scheduling',
        description: 'Schedule missions with resource constraints, deadlines, and priorities.',
        icon: Clock,
        path: '/solver/mission-scheduling',
        color: 'text-sky-400'
    },
    {
        id: 'flow',
        title: 'Network Routing',
        description: 'Optimize network routing with cost and latency minimization.',
        icon: Network,
        path: '/solver/network-routing',
        color: 'text-indigo-400'
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export default function Home() {
    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative pt-20 pb-10 text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-4"
                >
                    <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
                        <span className="block text-text">Optimize Your</span>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-teal-400 animate-pulse">
                            Operations
                        </span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-text/70 leading-relaxed font-light">
                        Advanced mathematical optimization solvers for complex logistical and scheduling problems.
                        Fast, accurate, and futuristic.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                >
                    <Link
                        to="/problems"
                        className="inline-flex items-center space-x-3 bg-accent text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-accent/80 hover:shadow-[0_0_30px_#2196f34d] transition-all duration-300 transform hover:-translate-y-1"
                    >
                        <span>Start Solving</span>
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>
            </section>

            {/* Solver Overview Cards */}
            <section className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-white">Available Solvers</h2>
                    <Link to="/problems" className="text-accent hover:text-white transition-colors text-sm font-medium">
                        View All →
                    </Link>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {solvers.map((solver) => {
                        const Icon = solver.icon;
                        return (
                            <motion.div
                                key={solver.id}
                                variants={item}
                            >
                                <Link
                                    to={solver.path}
                                    className="block h-full p-6 glass-card group hover:border-accent/50 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <Icon className="w-24 h-24" />
                                    </div>

                                    <div className="relative z-10 space-y-4">
                                        <div className={`p-3 rounded-lg bg-white/5 w-fit ${solver.color}`}>
                                            <Icon className="w-8 h-8" />
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
                                                {solver.title}
                                            </h3>
                                            <p className="text-text/70 text-sm leading-relaxed">
                                                {solver.description}
                                            </p>
                                        </div>

                                        <div className="pt-4 flex items-center text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                                            <span>Launch Solver</span>
                                            <ArrowRight className="w-4 h-4 ml-2" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </section>
        </div>
    );
}
