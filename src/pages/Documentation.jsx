import { motion } from 'framer-motion';
import { Book, Code, FileText, Search, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Documentation() {
    const sections = [
        {
            id: 'getting-started',
            title: 'Getting Started',
            icon: Book,
            items: [
                { title: 'Installation', link: '#installation' },
                { title: 'Quick Start Guide', link: '#quick-start' },
                { title: 'Configuration', link: '#configuration' },
                { title: 'First Optimization', link: '#first-optimization' }
            ]
        },
        {
            id: 'solvers',
            title: 'Solver Guides',
            icon: Code,
            items: [
                { title: 'Production Optimizer', link: '#production' },
                { title: 'Evacuation Solver', link: '#evacuation' },
                { title: 'Shift Scheduling', link: '#shift-scheduling' },
                { title: 'Mission Scheduling', link: '#mission-scheduling' },
                { title: 'Network Routing', link: '#network-routing' }
            ]
        },
        {
            id: 'advanced',
            title: 'Advanced Topics',
            icon: FileText,
            items: [
                { title: 'Custom Constraints', link: '#custom-constraints' },
                { title: 'Performance Tuning', link: '#performance' },
                { title: 'Batch Processing', link: '#batch' },
                { title: 'Integration Guide', link: '#integration' }
            ]
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
                    Documentation
                </h1>
                <p className="text-xl text-text/70 max-w-2xl mx-auto">
                    Everything you need to know about using ORIFY optimization solvers
                </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text/50 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search documentation..."
                        className="w-full bg-surface/50 border border-white/10 rounded-xl py-3 pl-12 pr-6 text-text focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 backdrop-blur-md transition-all placeholder-text/30"
                    />
                </div>
            </motion.div>

            {/* Documentation Sections */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sections.map((section, idx) => {
                    const Icon = section.icon;
                    return (
                        <motion.div
                            key={section.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + idx * 0.1 }}
                            className="glass-card p-6 space-y-4"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 rounded-lg bg-accent/20">
                                    <Icon className="w-6 h-6 text-accent" />
                                </div>
                                <h2 className="text-xl font-bold text-white">{section.title}</h2>
                            </div>
                            <ul className="space-y-2">
                                {section.items.map((item, itemIdx) => (
                                    <li key={itemIdx}>
                                        <a
                                            href={item.link}
                                            className="flex items-center justify-between text-text/70 hover:text-accent transition-colors py-2 group"
                                        >
                                            <span>{item.title}</span>
                                            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    );
                })}
            </div>

            {/* Quick Links */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="glass-card p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Quick Links</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link to="/api-reference" className="flex items-center gap-3 p-4 bg-surface/30 rounded-lg hover:bg-surface/50 transition-all group">
                        <Code className="w-5 h-5 text-accent" />
                        <div>
                            <h3 className="font-semibold text-white group-hover:text-accent transition-colors">API Reference</h3>
                            <p className="text-sm text-text/50">Complete API documentation</p>
                        </div>
                    </Link>
                    <Link to="/case-studies" className="flex items-center gap-3 p-4 bg-surface/30 rounded-lg hover:bg-surface/50 transition-all group">
                        <FileText className="w-5 h-5 text-accent" />
                        <div>
                            <h3 className="font-semibold text-white group-hover:text-accent transition-colors">Case Studies</h3>
                            <p className="text-sm text-text/50">Real-world examples</p>
                        </div>
                    </Link>
                </div>
            </motion.div>

            {/* Installation Guide */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="glass-card p-8" id="installation">
                <h2 className="text-2xl font-bold text-white mb-6">Installation</h2>
                <div className="space-y-4">
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Prerequisites</h3>
                        <ul className="list-disc list-inside text-text/70 space-y-1">
                            <li>Node.js v16 or higher</li>
                            <li>Python 3.8 or higher</li>
                            <li>Gurobi Optimizer (with valid license)</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Backend Setup</h3>
                        <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto">
                            <code className="text-sm text-green-400">
                                {`cd backend
python -m venv venv
.\\venv\\Scripts\\activate
pip install fastapi uvicorn pydantic gurobipy
uvicorn productionPL:app --reload`}
                            </code>
                        </pre>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Frontend Setup</h3>
                        <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto">
                            <code className="text-sm text-green-400">
                                {`npm install
npm run dev`}
                            </code>
                        </pre>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
