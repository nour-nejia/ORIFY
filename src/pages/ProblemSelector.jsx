import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Search, ArrowRight, Factory, Truck, Clock, Network, Calendar, Users } from 'lucide-react';

const solvers = [
    {
        id: 'production',
        title: 'Production',
        description: 'Optimize resource allocation to maximize profit under constraints.',
        icon: Factory,
        path: '/solver/production',
        color: 'text-blue-400',
        tags: ['Linear Programming', 'Resource Allocation', 'Profit Maximization']
    },
    {
        id: 'transport',
        title: 'People Evacuation',
        description: 'Maximize evacuation flow during emergency scenarios while respecting time and capacity constraints.',
        icon: Users,
        path: '/solver/evacuation',
        color: 'text-green-400',
        tags: ['Network Flow', 'Bi-Criteria', 'Time Optimization']
    },
    {
        id: 'shift',
        title: 'Shift Scheduling',
        description: 'Optimize staff hiring and scheduling to minimize costs while meeting demand.',
        icon: Calendar,
        path: '/solver/shift-scheduling',
        color: 'text-purple-400',
        tags: ['Hiring', 'Scheduling', 'Cost Optimization']
    },
    {
        id: 'job',
        title: 'Mission Scheduling',
        description: 'Schedule missions with resource constraints, deadlines, and priorities.',
        icon: Clock,
        path: '/solver/mission-scheduling',
        color: 'text-sky-400',
        tags: ['Scheduling', 'Resources', 'Priorities']
    },
    {
        id: 'flow',
        title: 'Network Routing',
        description: 'Optimize network routing with cost and latency minimization.',
        icon: Network,
        path: '/solver/network-routing',
        color: 'text-indigo-400',
        tags: ['Network', 'Routing', 'Optimization']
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
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
};

export default function ProblemSelector() {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredSolvers = solvers.filter(solver =>
        solver.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        solver.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        solver.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="max-w-7xl mx-auto px-4 space-y-12">
            <div className="text-center space-y-6">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400"
                >
                    Select Your Solver
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-text/70"
                >
                    Choose from our suite of specialized optimization tools
                </motion.p>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="max-w-md mx-auto relative group"
                >
                    <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text/50 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search solvers..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-surface/50 border border-white/10 rounded-full py-3 pl-12 pr-6 text-text focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 backdrop-blur-md transition-all placeholder-text/30"
                        />
                    </div>
                </motion.div>
            </div>

            {/* Grid */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {filteredSolvers.map((solver) => {
                    const Icon = solver.icon;
                    return (
                        <motion.div key={solver.id} variants={item}>
                            <Link to={solver.path} className="block h-full">
                                <div className="h-full glass-card p-6 flex flex-col justify-between group hover:border-accent/50 hover:shadow-[0_0_30px_rgba(33,150,243,0.1)] relative overflow-hidden transition-all duration-300">
                                    {/* Hover Gradient Background */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                    <div>
                                        <div className="flex justify-between items-start mb-6">
                                            <div className={`p-3 rounded-xl bg-surface/50 border border-white/5 ${solver.color} group-hover:scale-110 transition-transform duration-300`}>
                                                <Icon className="w-8 h-8" />
                                            </div>
                                            <div className="p-2 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0">
                                                <ArrowRight className="w-5 h-5 text-accent" />
                                            </div>
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-3">{solver.title}</h3>
                                        <p className="text-text/70 mb-6 text-sm leading-relaxed">{solver.description}</p>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {solver.tags.map(tag => (
                                            <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 text-text/50 border border-white/5">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    );
                })}
            </motion.div>

            {filteredSolvers.length === 0 && (
                <div className="text-center text-text/50 py-12">
                    <p>No solvers found matching "{searchQuery}"</p>
                </div>
            )}
        </div>
    );
}
