import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Plus, Trash2, AlertCircle, CheckCircle, Clock, Users, TrendingUp, ArrowRight, Activity, Timer, RotateCcw } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import axios from 'axios';

export default function EvacuationSolver() {
    const [sources, setSources] = useState([{ name: 'Atelier_A', people: 25 }]);
    const [sinks, setSinks] = useState(['Sortie_Nord', 'Sortie_Sud']);
    const [edges, setEdges] = useState([
        { from: 'Atelier_A', to: 'Couloir_1', capacity: 15, time: 10 }
    ]);
    const [maxTime, setMaxTime] = useState(60);
    const [alpha, setAlpha] = useState(0.7);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const addSource = () => {
        setSources([...sources, { name: '', people: 0 }]);
    };

    const removeSource = (index) => {
        setSources(sources.filter((_, i) => i !== index));
    };

    const updateSource = (index, field, value) => {
        const newSources = [...sources];
        newSources[index][field] = field === 'people' ? parseInt(value) || 0 : value;
        setSources(newSources);
    };

    const addSink = () => {
        setSinks([...sinks, '']);
    };

    const removeSink = (index) => {
        setSinks(sinks.filter((_, i) => i !== index));
    };

    const updateSink = (index, value) => {
        const newSinks = [...sinks];
        newSinks[index] = value;
        setSinks(newSinks);
    };

    const addEdge = () => {
        setEdges([...edges, { from: '', to: '', capacity: 0, time: 0 }]);
    };

    const removeEdge = (index) => {
        setEdges(edges.filter((_, i) => i !== index));
    };

    const updateEdge = (index, field, value) => {
        const newEdges = [...edges];
        if (field === 'capacity' || field === 'time') {
            newEdges[index][field] = parseInt(value) || 0;
        } else {
            newEdges[index][field] = value;
        }
        setEdges(newEdges);
    };

    const resetAll = () => {
        setSources([{ name: 'Atelier_A', people: 25 }]);
        setSinks(['Sortie_Nord', 'Sortie_Sud']);
        setEdges([{ from: 'Atelier_A', to: 'Couloir_1', capacity: 15, time: 10 }]);
        setMaxTime(60);
        setAlpha(0.7);
        setResult(null);
        setError(null);
    };

    const loadExample = () => {
        setSources([
            { name: 'Atelier_A', people: 25 },
            { name: 'Atelier_B', people: 30 },
            { name: 'Bureau', people: 15 },
            { name: 'Entrepot', people: 20 }
        ]);
        setSinks(['Sortie_Nord', 'Sortie_Sud', 'Sortie_Est']);
        setEdges([
            { from: 'Atelier_A', to: 'Couloir_1', capacity: 15, time: 10 },
            { from: 'Atelier_A', to: 'Couloir_2', capacity: 12, time: 8 },
            { from: 'Atelier_B', to: 'Couloir_2', capacity: 18, time: 12 },
            { from: 'Atelier_B', to: 'Couloir_3', capacity: 15, time: 15 },
            { from: 'Bureau', to: 'Couloir_1', capacity: 10, time: 5 },
            { from: 'Bureau', to: 'Hall', capacity: 8, time: 7 },
            { from: 'Entrepot', to: 'Couloir_3', capacity: 12, time: 20 },
            { from: 'Entrepot', to: 'Couloir_4', capacity: 10, time: 18 },
            { from: 'Couloir_1', to: 'Hall', capacity: 20, time: 8 },
            { from: 'Couloir_2', to: 'Hall', capacity: 25, time: 10 },
            { from: 'Couloir_3', to: 'Couloir_4', capacity: 15, time: 5 },
            { from: 'Couloir_4', to: 'Hall', capacity: 18, time: 12 },
            { from: 'Hall', to: 'Sortie_Nord', capacity: 30, time: 15 },
            { from: 'Hall', to: 'Sortie_Sud', capacity: 25, time: 12 },
            { from: 'Couloir_3', to: 'Sortie_Est', capacity: 20, time: 10 },
            { from: 'Couloir_4', to: 'Sortie_Est', capacity: 15, time: 8 }
        ]);
        setMaxTime(60);
        setAlpha(0.7);
    };

    const handleSolve = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const sourcesObj = {};
            sources.forEach(s => {
                if (s.name) sourcesObj[s.name] = s.people;
            });

            const edgesData = edges.map(e => ({
                from_node: e.from,
                to_node: e.to,
                capacity: e.capacity,
                time: e.time
            }));

            const response = await axios.post('http://localhost:8000/api/solve/evacuation', {
                sources: sourcesObj,
                sinks: sinks.filter(s => s !== ''),
                edges: edgesData,
                max_time: maxTime,
                alpha: 0.999
            });

            if (response.data.status === 'optimal') {
                setResult(response.data);
            } else {
                setError(response.data.message || 'No feasible solution found');
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Failed to solve');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 space-y-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-4"
            >
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                    People Evacuation Solver
                </h1>
                <p className="text-xl text-text/70">
                    Maximize evacuation flow during emergency scenarios while respecting time and capacity constraints.
                </p>
                <div className="flex gap-3 justify-center">
                    <button
                        onClick={resetAll}
                        className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-400 transition-all flex items-center gap-2"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset All
                    </button>
                    <button
                        onClick={loadExample}
                        className="px-4 py-2 bg-accent/20 hover:bg-accent/30 border border-accent/50 rounded-lg text-accent transition-all"
                    >
                        Load Factory Example
                    </button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column - Input */}
                <div className="space-y-6">
                    {/* Sources */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-6"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-white">Sources (Starting Points)</h2>
                            <button
                                onClick={addSource}
                                className="p-2 bg-accent/20 hover:bg-accent/30 rounded-lg transition-all"
                            >
                                <Plus className="w-5 h-5 text-accent" />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {sources.map((source, idx) => (
                                <div key={idx} className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        value={source.name}
                                        onChange={(e) => updateSource(idx, 'name', e.target.value)}
                                        className="flex-1 bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50"
                                    />
                                    <input
                                        type="number"
                                        placeholder="People"
                                        value={source.people}
                                        onChange={(e) => updateSource(idx, 'people', e.target.value)}
                                        className="w-24 bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50"
                                    />
                                    <button
                                        onClick={() => removeSource(idx)}
                                        className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all"
                                    >
                                        <Trash2 className="w-5 h-5 text-red-400" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Sinks */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card p-6"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-white">Sinks (Exit Points)</h2>
                            <button
                                onClick={addSink}
                                className="p-2 bg-accent/20 hover:bg-accent/30 rounded-lg transition-all"
                            >
                                <Plus className="w-5 h-5 text-accent" />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {sinks.map((sink, idx) => (
                                <div key={idx} className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Exit name"
                                        value={sink}
                                        onChange={(e) => updateSink(idx, e.target.value)}
                                        className="flex-1 bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50"
                                    />
                                    <button
                                        onClick={() => removeSink(idx)}
                                        className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all"
                                    >
                                        <Trash2 className="w-5 h-5 text-red-400" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Parameters */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card p-6"
                    >
                        <h2 className="text-xl font-bold text-white mb-4">Parameters</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-text/70 mb-2">Max Time (seconds)</label>
                                <input
                                    type="number"
                                    value={maxTime}
                                    onChange={(e) => setMaxTime(parseInt(e.target.value) || 0)}
                                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column - Edges */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-6"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-white">Edges (Paths)</h2>
                            <button
                                onClick={addEdge}
                                className="p-2 bg-accent/20 hover:bg-accent/30 rounded-lg transition-all"
                            >
                                <Plus className="w-5 h-5 text-accent" />
                            </button>
                        </div>
                        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                            {edges.map((edge, idx) => (
                                <div key={idx} className="glass-card p-3 space-y-2">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="From"
                                            value={edge.from}
                                            onChange={(e) => updateEdge(idx, 'from', e.target.value)}
                                            className="flex-1 bg-surface/50 border border-white/10 rounded-lg px-2 py-1 text-sm text-text focus:outline-none focus:border-accent/50"
                                        />
                                        <ArrowRight className="w-5 h-5 text-accent self-center" />
                                        <input
                                            type="text"
                                            placeholder="To"
                                            value={edge.to}
                                            onChange={(e) => updateEdge(idx, 'to', e.target.value)}
                                            className="flex-1 bg-surface/50 border border-white/10 rounded-lg px-2 py-1 text-sm text-text focus:outline-none focus:border-accent/50"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="flex-1">
                                            <label className="block text-xs text-text/70 mb-1 ml-1">Capacity</label>
                                            <input
                                                type="number"
                                                placeholder="Max people"
                                                value={edge.capacity}
                                                onChange={(e) => updateEdge(idx, 'capacity', e.target.value)}
                                                className="w-full bg-surface/50 border border-white/10 rounded-lg px-2 py-1 text-sm text-text focus:outline-none focus:border-accent/50"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <label className="block text-xs text-text/70 mb-1 ml-1">Time (s)</label>
                                            <input
                                                type="number"
                                                placeholder="Seconds"
                                                value={edge.time}
                                                onChange={(e) => updateEdge(idx, 'time', e.target.value)}
                                                className="w-full bg-surface/50 border border-white/10 rounded-lg px-2 py-1 text-sm text-text focus:outline-none focus:border-accent/50"
                                            />
                                        </div>
                                        <div className="flex flex-col justify-end">
                                            <button
                                                onClick={() => removeEdge(idx)}
                                                className="p-1.5 mb-[2px] bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all h-[30px]"
                                            >
                                                <Trash2 className="w-4 h-4 text-red-400" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div >
            </div >

            {/* Solve Button */}
            < motion.div
                initial={{ opacity: 0, y: 20 }
                }
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center"
            >
                <button
                    onClick={handleSolve}
                    disabled={loading}
                    className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
                >
                    {loading ? (
                        <>
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Solving...
                        </>
                    ) : (
                        <>
                            <Play className="w-6 h-6" />
                            Solve Evacuation
                        </>
                    )}
                </button>
            </motion.div >

            {/* Error */}
            {
                error && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-6 border-red-500/50"
                    >
                        <div className="flex items-start gap-3">
                            <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="text-lg font-bold text-red-400 mb-2">Error</h3>
                                <p className="text-text/70">{error}</p>
                            </div>
                        </div>
                    </motion.div>
                )
            }

            {/* Results */}
            {
                result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Activity className="w-8 h-8 text-accent" />
                            <h2 className="text-3xl font-bold text-white">Analysis Results</h2>
                        </div>

                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="glass-card p-6 relative overflow-hidden group"
                            >
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-500/20 rounded-full blur-xl group-hover:bg-green-500/30 transition-all"></div>
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="text-text/70 font-medium">Evacuation Rate</p>
                                        <h3 className="text-4xl font-bold text-white mt-1">{result.percentage}%</h3>
                                    </div>
                                    <div className="p-3 bg-green-500/20 rounded-xl text-green-400">
                                        <TrendingUp className="w-6 h-6" />
                                    </div>
                                </div>
                                <p className="text-sm text-text/50">
                                    {result.total_flow} of {result.total_people} people evacuated
                                </p>
                                <div className="mt-4 h-2 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${result.percentage}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
                                    />
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="glass-card p-6 relative overflow-hidden group"
                            >
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/20 rounded-full blur-xl group-hover:bg-blue-500/30 transition-all"></div>
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="text-text/70 font-medium">Optimized Time</p>
                                        <h3 className="text-4xl font-bold text-white mt-1">{result.total_time}s</h3>
                                    </div>
                                    <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400">
                                        <Timer className="w-6 h-6" />
                                    </div>
                                </div>
                                <p className="text-sm text-text/50">
                                    Total duration for complete evacuation
                                </p>
                            </motion.div>

                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="glass-card p-6 relative overflow-hidden group"
                            >
                                <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-500/20 rounded-full blur-xl group-hover:bg-purple-500/30 transition-all"></div>
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="text-text/70 font-medium">Status</p>
                                        <h3 className="text-4xl font-bold text-white mt-1 capitalize">{result.status}</h3>
                                    </div>
                                    <div className="p-3 bg-purple-500/20 rounded-xl text-purple-400">
                                        <CheckCircle className="w-6 h-6" />
                                    </div>
                                </div>
                                <p className="text-sm text-text/50">
                                    Solver execution status
                                </p>
                            </motion.div>
                        </div>

                        {/* Charts Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Pie Chart */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="glass-card p-8"
                            >
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Users className="w-5 h-5 text-accent" />
                                    Evacuation Distribution
                                </h3>
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={[
                                                    { name: 'Evacuated', value: result.total_flow },
                                                    { name: 'Stranded', value: result.total_people - result.total_flow }
                                                ]}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={100}
                                                paddingAngle={5}
                                                dataKey="value"
                                                label={({ name, percent }) => `${(percent * 100).toFixed(1)}%`}
                                            >
                                                <Cell fill="#22c55e" /> {/* Green for Success */}
                                                <Cell fill="#ef4444" /> {/* Red for Stranded */}
                                            </Pie>
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #ffffff20', borderRadius: '8px' }}
                                                itemStyle={{ color: '#fff' }}
                                            />
                                            <Legend verticalAlign="bottom" height={36} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </motion.div>

                            {/* Bar Chart - Exits */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                className="glass-card p-8"
                            >
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <ArrowRight className="w-5 h-5 text-accent" />
                                    Evacuations per Exit
                                </h3>
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart
                                            data={Object.entries(result.received_per_sink).map(([name, value]) => ({ name, value }))}
                                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                        >
                                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                            <XAxis dataKey="name" stroke="#ffffff70" fontSize={12} tickLine={false} axisLine={false} />
                                            <YAxis stroke="#ffffff70" fontSize={12} tickLine={false} axisLine={false} />
                                            <Tooltip
                                                cursor={{ fill: '#ffffff05' }}
                                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #ffffff20', borderRadius: '8px' }}
                                                labelStyle={{ color: '#94a3b8' }}
                                            />
                                            <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} name="People" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </motion.div>
                        </div>

                        {/* Source Evacuation Table */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.35 }}
                            className="glass-card p-8"
                        >
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Users className="w-5 h-5 text-accent" />
                                Source Evacuation Details
                            </h3>
                            <div className="overflow-hidden rounded-xl border border-white/10">
                                <table className="w-full text-left">
                                    <thead className="bg-white/5">
                                        <tr>
                                            <th className="p-4 font-semibold text-white/90">Source Name</th>
                                            <th className="p-4 font-semibold text-white/90 text-right">People Evacuated</th>
                                            <th className="p-4 font-semibold text-white/90 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/10 text-text/80">
                                        {Object.entries(result.evacuated_per_source).map(([source, count], idx) => (
                                            <tr key={source} className="hover:bg-white/5 transition-colors">
                                                <td className="p-4 font-medium text-white">{source}</td>
                                                <td className="p-4 text-right font-bold text-accent">{count}</td>
                                                <td className="p-4 text-right">
                                                    {count > 0 ? (
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                                                            Active
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-text/50">
                                                            Inactive
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>

                        {/* Timeline Chart */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="glass-card p-8"
                        >
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Clock className="w-5 h-5 text-accent" />
                                Time per Exit (Seconds)
                            </h3>
                            <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        layout="vertical"
                                        data={Object.entries(result.time_per_sink).map(([name, value]) => ({ name, value }))}
                                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#ffffff10" />
                                        <XAxis type="number" stroke="#ffffff70" unit="s" />
                                        <YAxis dataKey="name" type="category" stroke="#ffffff70" width={100} />
                                        <Tooltip
                                            cursor={{ fill: '#ffffff05' }}
                                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #ffffff20', borderRadius: '8px' }}
                                            labelStyle={{ color: '#94a3b8' }}
                                        />
                                        <Bar dataKey="value" fill="#f59e0b" radius={[0, 4, 4, 0]} name="Time (s)" barSize={20} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>

                        {/* Edge Traffic Analysis */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="glass-card p-8"
                        >
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Activity className="w-5 h-5 text-accent" />
                                Support Traffic (People per Path)
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {Object.entries(result.flow_values)
                                    .filter(([_, flow]) => flow > 0)
                                    .map(([edge, flow]) => (
                                        <div key={edge} className="bg-surface/30 rounded-xl p-4 border border-white/5 hover:border-accent/30 transition-colors group">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 group-hover:text-blue-300 transition-all">
                                                        <ArrowRight className="w-4 h-4" />
                                                    </div>
                                                    <span className="font-medium text-text/80">{edge}</span>
                                                </div>
                                                <span className="text-2xl font-bold text-white">{flow}</span>
                                            </div>
                                            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: '100%' }}
                                                    transition={{ duration: 1 }}
                                                    className="h-full bg-blue-500/50"
                                                />
                                            </div>
                                            <p className="text-xs text-text/40 mt-2 text-right">people evacuated</p>
                                        </div>
                                    ))}
                            </div>
                            {Object.values(result.flow_values).every(v => v === 0) && (
                                <div className="text-center py-8 text-text/50">
                                    No traffic flow recorded on any path.
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )
            }
        </div >
    );
}
