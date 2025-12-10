import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Plus, Trash2, AlertCircle, CheckCircle, Clock, Award, TrendingUp, Calendar, RotateCcw } from 'lucide-react';
import axios from 'axios';

export default function JobScheduler() {
    const [missions, setMissions] = useState([
        { id: 'M1', duration: 3, priority: 10, deadline: 24, resources: { troops: 5, vehicles: 2 } }
    ]);
    const [resources, setResources] = useState([{ id: 1, name: 'troops', qty: 20 }, { id: 2, name: 'vehicles', qty: 8 }]);
    const [nextResourceId, setNextResourceId] = useState(3);
    const [horizon, setHorizon] = useState(24);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const addMission = () => {
        const newId = `M${missions.length + 1}`;
        setMissions([...missions, { id: newId, duration: 3, priority: 10, deadline: 24, resources: {} }]);
    };

    const removeMission = (index) => {
        setMissions(missions.filter((_, i) => i !== index));
    };

    const updateMission = (index, field, value) => {
        const newMissions = [...missions];
        if (field === 'duration' || field === 'priority' || field === 'deadline') {
            const numValue = parseInt(value) || 0;
            // Ensure priority is never negative
            newMissions[index][field] = field === 'priority' ? Math.max(0, numValue) : numValue;
        } else {
            newMissions[index][field] = value;
        }
        setMissions(newMissions);
    };

    const updateMissionResource = (missionIndex, resourceName, value) => {
        const newMissions = [...missions];
        if (!newMissions[missionIndex].resources) {
            newMissions[missionIndex].resources = {};
        }
        newMissions[missionIndex].resources[resourceName] = parseInt(value) || 0;
        setMissions(newMissions);
    };

    const updateResourceName = (id, newName) => {
        setResources(resources.map(r => r.id === id ? { ...r, name: newName } : r));
    };

    const updateResourceQty = (id, value) => {
        setResources(resources.map(r => r.id === id ? { ...r, qty: parseInt(value) || 0 } : r));
    };

    const addResource = () => {
        setResources([...resources, { id: nextResourceId, name: `resource${nextResourceId}`, qty: 10 }]);
        setNextResourceId(nextResourceId + 1);
    };

    const removeResource = (id) => {
        setResources(resources.filter(r => r.id !== id));
    };

    const resetAll = () => {
        setMissions([{ id: 'M1', duration: 3, priority: 10, deadline: 24, resources: { troops: 5, vehicles: 2 } }]);
        setResources([{ id: 1, name: 'troops', qty: 20 }, { id: 2, name: 'vehicles', qty: 8 }]);
        setNextResourceId(3);
        setHorizon(24);
        setResult(null);
        setError(null);
    };

    const loadExample = () => {
        setMissions([
            { id: 'Alpha', duration: 4, priority: 100, deadline: 12, resources: { troops: 8, vehicles: 3, aircraft: 1 } },
            { id: 'Bravo', duration: 3, priority: 80, deadline: 10, resources: { troops: 5, vehicles: 2 } },
            { id: 'Charlie', duration: 5, priority: 90, deadline: 18, resources: { troops: 10, vehicles: 4, aircraft: 2 } },
            { id: 'Delta', duration: 2, priority: 60, deadline: 8, resources: { troops: 3, vehicles: 1 } },
            { id: 'Echo', duration: 6, priority: 95, deadline: 24, resources: { troops: 12, vehicles: 5, aircraft: 3 } }
        ]);
        setResources([{ id: 1, name: 'troops', qty: 20 }, { id: 2, name: 'vehicles', qty: 8 }, { id: 3, name: 'aircraft', qty: 4 }]);
        setNextResourceId(4);
        setHorizon(24);
    };

    const handleSolve = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            // Convert resources array to object for backend
            const resourcesObj = {};
            resources.forEach(r => { resourcesObj[r.name] = r.qty; });

            const response = await axios.post('http://localhost:8000/api/solve/job-scheduling', {
                missions: missions,
                resources: resourcesObj,
                horizon: horizon,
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

    const getMissionColor = (priority) => {
        if (priority >= 90) return 'bg-red-500/80 border-red-500';
        if (priority >= 70) return 'bg-orange-500/80 border-orange-500';
        if (priority >= 50) return 'bg-yellow-500/80 border-yellow-500';
        return 'bg-blue-500/80 border-blue-500';
    };

    return (
        <div className="max-w-7xl mx-auto px-4 space-y-8">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-400">
                    Mission Scheduling
                </h1>
                <p className="text-xl text-text/70">
                    Schedule missions with resource constraints, deadlines, and priorities
                </p>
                <div className="flex gap-3 justify-center">
                    <button onClick={resetAll} className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-400 transition-all flex items-center gap-2">
                        <RotateCcw className="w-4 h-4" />
                        Reset All
                    </button>
                    <button onClick={loadExample} className="px-4 py-2 bg-accent/20 hover:bg-accent/30 border border-accent/50 rounded-lg text-accent transition-all">
                        Load Military Example
                    </button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
                        <h2 className="text-xl font-bold text-white mb-4">Resources Available</h2>
                        <div className="space-y-3">
                            {resources.map((resource) => (
                                <div key={resource.id} className="flex gap-2 items-center">
                                    <input type="text" value={resource.name} onChange={(e) => updateResourceName(resource.id, e.target.value)}
                                        className="flex-1 bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:border-accent/50" />
                                    <input type="number" value={resource.qty} onChange={(e) => updateResourceQty(resource.id, e.target.value)}
                                        className="w-24 bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:border-accent/50" />
                                    <button onClick={() => removeResource(resource.id)} className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all">
                                        <Trash2 className="w-4 h-4 text-red-400" />
                                    </button>
                                </div>
                            ))}
                            <button onClick={addResource} className="w-full px-3 py-2 bg-surface/50 hover:bg-surface/70 rounded-lg text-sm transition-all">
                                Add Resource
                            </button>
                        </div>
                        <div className="mt-4">
                            <label className="block text-sm text-text/70 mb-2">Time Horizon (hours)</label>
                            <input type="number" value={horizon} onChange={(e) => setHorizon(parseInt(e.target.value) || 24)}
                                className="w-full bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50" />
                        </div>
                    </motion.div>
                </div>

                <div className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-white">Missions</h2>
                            <button onClick={addMission} className="p-2 bg-accent/20 hover:bg-accent/30 rounded-lg transition-all">
                                <Plus className="w-5 h-5 text-accent" />
                            </button>
                        </div>
                        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                            {missions.map((mission, idx) => (
                                <div key={idx} className="glass-card p-3 space-y-2">
                                    <div className="flex gap-2">
                                        <input type="text" placeholder="ID" value={mission.id} onChange={(e) => updateMission(idx, 'id', e.target.value)}
                                            className="flex-1 bg-surface/50 border border-white/10 rounded-lg px-2 py-1 text-sm text-text focus:outline-none focus:border-accent/50" />
                                        <button onClick={() => removeMission(idx)} className="p-1 bg-red-500/20 hover:bg-red-500/30 rounded transition-all">
                                            <Trash2 className="w-4 h-4 text-red-400" />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        <div>
                                            <label className="text-[10px] text-text/50">Duration</label>
                                            <input type="number" value={mission.duration} onChange={(e) => updateMission(idx, 'duration', e.target.value)}
                                                className="w-full bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] text-text/50">Priority</label>
                                            <input type="number" min="0" value={mission.priority} onChange={(e) => updateMission(idx, 'priority', e.target.value)}
                                                className="w-full bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] text-text/50">Deadline</label>
                                            <input type="number" value={mission.deadline} onChange={(e) => updateMission(idx, 'deadline', e.target.value)}
                                                className="w-full bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] text-text/50">Resources Required</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {resources.map(resource => (
                                                <div key={resource.id} className="space-y-1">
                                                    <label className="text-[9px] text-text/40 capitalize block">{resource.name}</label>
                                                    <input type="number" placeholder="0"
                                                        value={mission.resources[resource.name] || ''}
                                                        onChange={(e) => updateMissionResource(idx, resource.name, e.target.value)}
                                                        className="w-full bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                                </div>
                                            ))}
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
                    className="px-8 py-4 bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-sky-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3">
                    {loading ? (
                        <>
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Optimizing...
                        </>
                    ) : (
                        <>
                            <Play className="w-6 h-6" />
                            Optimize Schedule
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
                                <Award className="w-6 h-6 text-yellow-400" />
                                <h3 className="text-sm text-text/70">Total Priority</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">{result.total_priority}</p>
                        </div>
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <CheckCircle className="w-6 h-6 text-green-400" />
                                <h3 className="text-sm text-text/70">Scheduled</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">{result.scheduled_count}/{missions.length}</p>
                        </div>
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <TrendingUp className="w-6 h-6 text-blue-400" />
                                <h3 className="text-sm text-text/70">Objective</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">{result.objective}</p>
                        </div>
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <Clock className="w-6 h-6 text-cyan-400" />
                                <h3 className="text-sm text-text/70">Status</h3>
                            </div>
                            <p className="text-2xl font-bold text-green-400 capitalize">{result.status}</p>
                        </div>
                    </div>

                    {/* Gantt Chart */}
                    <div className="glass-card p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <Calendar className="w-6 h-6 text-sky-400" />
                            <h3 className="text-xl font-bold text-white">Schedule Timeline (Gantt Chart)</h3>
                        </div>
                        <div className="space-y-3">
                            {Object.entries(result.schedule).map(([missionId, info]) => (
                                <div key={missionId} className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-text/70 w-20">{missionId}</span>
                                        <div className="flex-1 relative h-10 bg-surface/30 rounded-lg overflow-hidden">
                                            <div className="absolute inset-y-0 flex items-center text-[10px] text-text/30 px-2 gap-1">
                                                {Array.from({ length: horizon }, (_, i) => (
                                                    <span key={i} className="flex-1 text-center border-r border-white/5">{i}</span>
                                                ))}
                                            </div>
                                            <div
                                                className={`absolute inset-y-0 ${getMissionColor(info.priority)} border-2 rounded flex items-center justify-center text-white text-xs font-bold`}
                                                style={{
                                                    left: `${(info.start / horizon) * 100}%`,
                                                    width: `${(info.duration / horizon) * 100}%`
                                                }}
                                            >
                                                {info.start} → {info.end} (P:{info.priority})
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Resource Utilization */}
                    <div className="glass-card p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Resource Utilization</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {Object.entries(result.resource_utilization).map(([resource, util]) => (
                                <div key={resource} className="bg-surface/30 rounded-lg p-3">
                                    <p className="text-sm text-text/70 capitalize">{resource}</p>
                                    <p className="text-2xl font-bold text-cyan-400">{util}%</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {result.unscheduled_count > 0 && (
                        <div className="glass-card p-6 border-yellow-500/50">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="text-lg font-bold text-yellow-400 mb-2">Unscheduled Missions</h3>
                                    <p className="text-text/70">The following missions could not be scheduled: {result.unscheduled_missions.join(', ')}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </motion.div>
            )}
        </div>
    );
}
