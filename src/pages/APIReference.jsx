import { motion } from 'framer-motion';
import { Code2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function APIReference() {
    const [copiedEndpoint, setCopiedEndpoint] = useState(null);

    const copyToClipboard = (text, id) => {
        navigator.clipboard.writeText(text);
        setCopiedEndpoint(id);
        setTimeout(() => setCopiedEndpoint(null), 2000);
    };

    const endpoints = [
        {
            id: 'production',
            name: 'Production Optimizer',
            method: 'POST',
            path: '/api/solve/production',
            description: 'Optimize resource allocation to maximize profit',
            request: {
                produits: ['Product A', 'Product B'],
                ressources: ['Resource 1', 'Resource 2'],
                profit: { 'Product A': 50, 'Product B': 40 },
                besoins: {
                    'Product A': { 'Resource 1': 2, 'Resource 2': 4 },
                    'Product B': { 'Resource 1': 3, 'Resource 2': 3 }
                },
                disponibilite: { 'Resource 1': 100, 'Resource 2': 90 }
            },
            response: {
                status: 'optimal',
                solution: { 'Product A': 20.0, 'Product B': 15.0 },
                profit: 1600.0
            }
        },
        {
            id: 'evacuation',
            name: 'Evacuation Solver',
            method: 'POST',
            path: '/api/solve/evacuation',
            description: 'Maximize evacuation flow with time constraints',
            request: {
                sources: { '0': 100 },
                sinks: [3],
                edges: [
                    { from_node: 0, to_node: 1, capacity: 50, cost: 10, time: 5 },
                    { from_node: 1, to_node: 3, capacity: 60, cost: 15, time: 3 }
                ]
            },
            response: {
                status: 'optimal',
                max_flow: 100,
                min_time: 8,
                flows: { '0_1': 50, '1_3': 50 }
            }
        },
        {
            id: 'shift',
            name: 'Shift Scheduling',
            method: 'POST',
            path: '/api/solve/shift-scheduling',
            description: 'Optimize staff hiring and scheduling',
            request: {
                candidates: [
                    {
                        name: 'Alice',
                        hiring_cost: 1000,
                        availability: {},
                        shift_preferences: {}
                    }
                ],
                days: ['Lundi', 'Mardi'],
                shifts: ['Matin', 'Garde'],
                demand: {}
            },
            response: {
                status: 'optimal',
                hired: ['Alice'],
                total_cost: 1000,
                assignments: {}
            }
        },
        {
            id: 'mission',
            name: 'Mission Scheduling',
            method: 'POST',
            path: '/api/solve/job-scheduling',
            description: 'Schedule missions with resource constraints',
            request: {
                missions: [
                    {
                        id: 'Alpha',
                        duration: 4,
                        priority: 100,
                        deadline: 12,
                        resources: { troops: 8, vehicles: 3 }
                    }
                ],
                resources: { troops: 20, vehicles: 8 },
                horizon: 24
            },
            response: {
                status: 'optimal',
                schedule: {
                    Alpha: { start: 0, end: 4, duration: 4, priority: 100 }
                },
                scheduled_count: 1
            }
        },
        {
            id: 'network',
            name: 'Network Routing',
            method: 'POST',
            path: '/api/solve/network-routing',
            description: 'Optimize network routing with cost and latency',
            request: {
                num_nodes: 5,
                edges: [
                    { source: 0, dest: 1, capacity: 100, cost: 10, latency: 5 }
                ],
                demand: 50,
                objective_type: 0
            },
            response: {
                status: 'optimal',
                flows: { '0_1': 50 },
                total_cost: 500,
                avg_latency: 5
            }
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                    API Reference
                </h1>
                <p className="text-xl text-text/70 max-w-2xl mx-auto">
                    Complete reference for all ORIFY API endpoints
                </p>
            </motion.div>

            {/* Base URL */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="glass-card p-6">
                <h2 className="text-lg font-bold text-white mb-4">Base URL</h2>
                <div className="flex items-center justify-between bg-black/30 p-4 rounded-lg">
                    <code className="text-accent">http://localhost:8000</code>
                    <button
                        onClick={() => copyToClipboard('http://localhost:8000', 'base-url')}
                        className="p-2 hover:bg-white/10 rounded transition-colors"
                    >
                        {copiedEndpoint === 'base-url' ? (
                            <Check className="w-4 h-4 text-green-400" />
                        ) : (
                            <Copy className="w-4 h-4 text-text/50" />
                        )}
                    </button>
                </div>
            </motion.div>

            {/* Endpoints */}
            <div className="space-y-8">
                {endpoints.map((endpoint, idx) => (
                    <motion.div
                        key={endpoint.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + idx * 0.1 }}
                        className="glass-card p-6 space-y-4"
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <Code2 className="w-5 h-5 text-accent" />
                                    <h2 className="text-xl font-bold text-white">{endpoint.name}</h2>
                                </div>
                                <p className="text-text/70 text-sm">{endpoint.description}</p>
                            </div>
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold">
                                {endpoint.method}
                            </span>
                        </div>

                        <div className="flex items-center justify-between bg-black/30 p-3 rounded-lg">
                            <code className="text-sm text-accent">{endpoint.path}</code>
                            <button
                                onClick={() => copyToClipboard(endpoint.path, endpoint.id)}
                                className="p-2 hover:bg-white/10 rounded transition-colors"
                            >
                                {copiedEndpoint === endpoint.id ? (
                                    <Check className="w-4 h-4 text-green-400" />
                                ) : (
                                    <Copy className="w-4 h-4 text-text/50" />
                                )}
                            </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div>
                                <h3 className="text-sm font-semibold text-white mb-2">Request Body</h3>
                                <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-xs">
                                    <code className="text-green-400">
                                        {JSON.stringify(endpoint.request, null, 2)}
                                    </code>
                                </pre>
                            </div>
                            <div>
                                <h3 className="text-sm font-semibold text-white mb-2">Response</h3>
                                <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-xs">
                                    <code className="text-blue-400">
                                        {JSON.stringify(endpoint.response, null, 2)}
                                    </code>
                                </pre>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Authentication Note */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="glass-card p-6 border-yellow-500/50">
                <h2 className="text-lg font-bold text-yellow-400 mb-2">Note</h2>
                <p className="text-text/70 text-sm">
                    Currently, all API endpoints are open and do not require authentication.
                    In production environments, implement proper authentication and rate limiting.
                </p>
            </motion.div>
        </div>
    );
}
