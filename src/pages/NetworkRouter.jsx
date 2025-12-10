import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Plus, Trash2, AlertCircle, CheckCircle, Network, TrendingUp, Zap, DollarSign, RotateCcw } from 'lucide-react';
import axios from 'axios';

export default function NetworkRouter() {
    const [numNodes, setNumNodes] = useState(5);
    const [edges, setEdges] = useState([
        { source: 0, dest: 1, capacity: 100, cost: 10, latency: 5 }
    ]);
    const [demand, setDemand] = useState(50);
    const [objectiveType, setObjectiveType] = useState(0); // 0=cost, 1=latency, 2=multi
    const [useReliability, setUseReliability] = useState(true);
    const [useBalance, setUseBalance] = useState(false);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const addEdge = () => {
        setEdges([...edges, { source: 0, dest: 1, capacity: 100, cost: 10, latency: 5 }]);
    };

    const removeEdge = (index) => {
        setEdges(edges.filter((_, i) => i !== index));
    };

    const updateEdge = (index, field, value) => {
        const newEdges = [...edges];
        newEdges[index][field] = field === 'source' || field === 'dest' ? parseInt(value) || 0 : parseFloat(value) || 0;
        setEdges(newEdges);
    };

    const resetAll = () => {
        setNumNodes(5);
        setEdges([{ source: 0, dest: 1, capacity: 100, cost: 10, latency: 5 }]);
        setDemand(50);
        setObjectiveType(0);
        setUseReliability(true);
        setUseBalance(false);
        setResult(null);
        setError(null);
    };

    const loadExample = () => {
        setNumNodes(6);
        setEdges([
            { source: 0, dest: 1, capacity: 100, cost: 10, latency: 5 },
            { source: 0, dest: 2, capacity: 80, cost: 8, latency: 3 },
            { source: 1, dest: 3, capacity: 90, cost: 12, latency: 4 },
            { source: 1, dest: 4, capacity: 70, cost: 9, latency: 6 },
            { source: 2, dest: 3, capacity: 85, cost: 11, latency: 7 },
            { source: 2, dest: 4, capacity: 75, cost: 7, latency: 4 },
            { source: 3, dest: 5, capacity: 95, cost: 13, latency: 5 },
            { source: 4, dest: 5, capacity: 100, cost: 10, latency: 3 }
        ]);
        setDemand(60);
        setObjectiveType(2);
        setUseReliability(true);
        setUseBalance(false);
    };

    const handleSolve = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await axios.post('http://localhost:8000/api/solve/network-routing', {
                num_nodes: numNodes,
                edges: edges,
                demand: demand,
                objective_type: objectiveType,
                use_reliability: useReliability,
                use_balance: useBalance,
                time_limit: 30
            });

            if (response.data.status === 'optimal' || response.data.status === 'suboptimal') {
                setResult(response.data);
            } else {
                setError(response.data.message || `Status: ${response.data.status}`);
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Failed to solve');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 space-y-8">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                    Network Routing Optimizer
                </h1>
                <p className="text-xl text-text/70">
                    Optimize data flow through networks - Minimize cost, latency, or both
                </p>
                <div className="flex gap-3 justify-center">
                    <button onClick={resetAll} className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-400 transition-all flex items-center gap-2">
                        <RotateCcw className="w-4 h-4" />
                        Reset All
                    </button>
                    <button onClick={loadExample} className="px-4 py-2 bg-accent/20 hover:bg-accent/30 border border-accent/50 rounded-lg text-accent transition-all">
                        Load Network Example
                    </button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
                        <h2 className="text-xl font-bold text-white mb-4">Network Configuration</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-text/70 mb-2">Number of Nodes</label>
                                <input type="number" value={numNodes} onChange={(e) => setNumNodes(parseInt(e.target.value) || 2)}
                                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50" />
                                <p className="text-xs text-text/50 mt-1">Source: Node 0, Destination: Node {numNodes - 1}</p>
                            </div>
                            <div>
                                <label className="block text-sm text-text/70 mb-2">Total Demand (units)</label>
                                <input type="number" value={demand} onChange={(e) => setDemand(parseFloat(e.target.value) || 0)}
                                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50" />
                            </div>
                            <div>
                                <label className="block text-sm text-text/70 mb-2">Objective</label>
                                <select value={objectiveType} onChange={(e) => setObjectiveType(parseInt(e.target.value))}
                                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50">
                                    <option value={0}>Minimize Cost</option>
                                    <option value={1}>Minimize Latency</option>
                                    <option value={2}>Multi-Criteria (Cost + Latency)</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-text/70">
                                    <input type="checkbox" checked={useReliability} onChange={(e) => setUseReliability(e.target.checked)} className="rounded" />
                                    Use Reliability (max 80% demand per link)
                                </label>
                                <label className="flex items-center gap-2 text-sm text-text/70">
                                    <input type="checkbox" checked={useBalance} onChange={(e) => setUseBalance(e.target.checked)} className="rounded" />
                                    Use Load Balancing (max 70% capacity per link)
                                </label>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-white">Network Edges</h2>
                            <button onClick={addEdge} className="p-2 bg-accent/20 hover:bg-accent/30 rounded-lg transition-all">
                                <Plus className="w-5 h-5 text-accent" />
                            </button>
                        </div>
                        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                            {edges.map((edge, idx) => (
                                <div key={idx} className="glass-card p-3 space-y-2">
                                    <div className="flex gap-2">
                                        <input type="number" placeholder="From" value={edge.source} onChange={(e) => updateEdge(idx, 'source', e.target.value)}
                                            className="w-16 bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                        <span className="text-accent self-center">→</span>
                                        <input type="number" placeholder="To" value={edge.dest} onChange={(e) => updateEdge(idx, 'dest', e.target.value)}
                                            className="w-16 bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                        <button onClick={() => removeEdge(idx)} className="p-1 bg-red-500/20 hover:bg-red-500/30 rounded transition-all">
                                            <Trash2 className="w-4 h-4 text-red-400" />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        <div>
                                            <label className="text-[10px] text-text/50">Capacity</label>
                                            <input type="number" value={edge.capacity} onChange={(e) => updateEdge(idx, 'capacity', e.target.value)}
                                                className="w-full bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] text-text/50">Cost</label>
                                            <input type="number" value={edge.cost} onChange={(e) => updateEdge(idx, 'cost', e.target.value)}
                                                className="w-full bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] text-text/50">Latency</label>
                                            <input type="number" value={edge.latency} onChange={(e) => updateEdge(idx, 'latency', e.target.value)}
                                                className="w-full bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center">
                <button onClick={handleSolve} disabled={loading}
                    className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-indigo-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3">
                    {loading ? (
                        <>
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Optimizing...
                        </>
                    ) : (
                        <>
                            <Play className="w-6 h-6" />
                            Optimize Network
                        </>
                    )}
                </button>
            </motion.div>

            {error && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-6 border-red-500/50">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="text-lg font-bold text-red-400 mb-2">Error</h3>
                            <p className="text-text/70">{error}</p>
                        </div>
                    </div>
                </motion.div>
            )}

            {result && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <DollarSign className="w-6 h-6 text-green-400" />
                                <h3 className="text-sm text-text/70">Total Cost</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">{result.total_cost}</p>
                        </div>
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <Zap className="w-6 h-6 text-yellow-400" />
                                <h3 className="text-sm text-text/70">Avg Latency</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">{result.avg_latency}ms</p>
                        </div>
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <Network className="w-6 h-6 text-indigo-400" />
                                <h3 className="text-sm text-text/70">Active Links</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">{result.active_links}</p>
                        </div>
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <TrendingUp className="w-6 h-6 text-blue-400" />
                                <h3 className="text-sm text-text/70">Utilization</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">{result.avg_utilization}%</p>
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Main Routing Paths</h3>
                        <div className="space-y-2">
                            {result.main_paths && result.main_paths.length > 0 ? (
                                result.main_paths.map((pathInfo, idx) => (
                                    <div key={idx} className="bg-surface/30 rounded-lg p-3 flex justify-between items-center">
                                        <span className="text-text/70 font-mono text-sm">{pathInfo.path}</span>
                                        <span className="text-indigo-400 font-bold">Flow: {pathInfo.flow}</span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-text/50">No paths found</p>
                            )}
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Flow Distribution</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {Object.entries(result.flows).map(([edge, flow]) => (
                                <div key={edge} className="bg-surface/30 rounded-lg p-3">
                                    <p className="text-xs text-text/50">{edge.replace('_', ' → ')}</p>
                                    <p className="text-lg font-bold text-indigo-400">{flow}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Network Statistics</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-surface/30 rounded-lg p-3">
                                <p className="text-sm text-text/70">Total Flow</p>
                                <p className="text-2xl font-bold text-white">{result.total_flow}</p>
                            </div>
                            <div className="bg-surface/30 rounded-lg p-3">
                                <p className="text-sm text-text/70">Capacity Used</p>
                                <p className="text-2xl font-bold text-white">{result.total_capacity_used}</p>
                            </div>
                            <div className="bg-surface/30 rounded-lg p-3">
                                <p className="text-sm text-text/70">Total Capacity</p>
                                <p className="text-2xl font-bold text-white">{result.total_capacity}</p>
                            </div>
                            <div className="bg-surface/30 rounded-lg p-3">
                                <p className="text-sm text-text/70">Status</p>
                                <p className="text-lg font-bold text-green-400 capitalize">{result.status}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
