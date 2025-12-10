import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Plus, Trash2, AlertCircle, CheckCircle, Users, DollarSign, Calendar, RotateCcw } from 'lucide-react';
import axios from 'axios';

export default function ShiftScheduler() {
    const [candidates, setCandidates] = useState([
        { id: 'E1', hire_cost: 3000, qualifications: { infirmier: 1, medecin: 0 } }
    ]);
    const [days, setDays] = useState(['Lun', 'Mar', 'Mer', 'Jeu', 'Ven']);
    const shifts = ['Matin', 'Garde']; // Fixed: Matin (8AM-2PM), Garde (2PM-8AM)
    const [competences, setCompetences] = useState(['infirmier', 'medecin']);
    const [demand, setDemand] = useState({});
    const [availability, setAvailability] = useState({});
    const [minShifts, setMinShifts] = useState(2);
    const [maxShifts, setMaxShifts] = useState(10);
    const [maxConsecMorning, setMaxConsecMorning] = useState(3);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const addCandidate = () => {
        const newId = `E${candidates.length + 1}`;
        const quals = {};
        competences.forEach(c => quals[c] = 0);
        setCandidates([...candidates, { id: newId, hire_cost: 3000, qualifications: quals }]);
    };

    const removeCandidate = (index) => {
        setCandidates(candidates.filter((_, i) => i !== index));
    };

    const updateCandidate = (index, field, value) => {
        const newCandidates = [...candidates];
        if (field === 'hire_cost') {
            newCandidates[index][field] = parseFloat(value) || 0;
        } else {
            newCandidates[index][field] = value;
        }
        setCandidates(newCandidates);
    };

    const updateQualification = (candIndex, comp, value) => {
        const newCandidates = [...candidates];
        newCandidates[candIndex].qualifications[comp] = value ? 1 : 0;
        setCandidates(newCandidates);
    };

    const addDay = () => {
        setDays([...days, `Day${days.length + 1}`]);
    };

    const addCompetence = () => {
        const newComp = `comp${competences.length + 1}`;
        setCompetences([...competences, newComp]);
        const newCandidates = candidates.map(c => ({
            ...c,
            qualifications: { ...c.qualifications, [newComp]: 0 }
        }));
        setCandidates(newCandidates);
    };

    const updateDemand = (day, shift, comp, value) => {
        const newDemand = { ...demand };
        if (!newDemand[day]) newDemand[day] = {};
        if (!newDemand[day][shift]) newDemand[day][shift] = {};
        newDemand[day][shift][comp] = parseInt(value) || 0;
        setDemand(newDemand);
    };

    const resetAll = () => {
        setCandidates([{ id: 'E1', hire_cost: 3000, qualifications: { infirmier: 1, medecin: 0 } }]);
        setDays(['Lun', 'Mar', 'Mer', 'Jeu', 'Ven']);
        setCompetences(['infirmier', 'medecin']);
        setDemand({});
        setAvailability({});
        setMinShifts(2);
        setMaxShifts(10);
        setMaxConsecMorning(3);
        setResult(null);
        setError(null);
    };

    const loadExample = () => {
        setCandidates([
            { id: 'Alice', hire_cost: 3000, qualifications: { infirmier: 1, medecin: 0 } },
            { id: 'Bob', hire_cost: 3200, qualifications: { infirmier: 1, medecin: 0 } },
            { id: 'Charlie', hire_cost: 5000, qualifications: { infirmier: 0, medecin: 1 } },
            { id: 'Diana', hire_cost: 4800, qualifications: { infirmier: 1, medecin: 1 } },
            { id: 'Eve', hire_cost: 3100, qualifications: { infirmier: 1, medecin: 0 } },
            { id: 'Frank', hire_cost: 5200, qualifications: { infirmier: 0, medecin: 1 } },
            { id: 'Grace', hire_cost: 4900, qualifications: { infirmier: 1, medecin: 1 } },
            { id: 'Henry', hire_cost: 3300, qualifications: { infirmier: 1, medecin: 0 } }
        ]);
        setDays(['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']);
        setCompetences(['infirmier', 'medecin']);

        // Feasible demand: reduced Garde medecin requirement on some days
        const exampleDemand = {
            'Lun': { 'Matin': { 'infirmier': 2, 'medecin': 1 }, 'Garde': { 'infirmier': 1, 'medecin': 1 } },
            'Mar': { 'Matin': { 'infirmier': 2, 'medecin': 1 }, 'Garde': { 'infirmier': 1, 'medecin': 0 } },
            'Mer': { 'Matin': { 'infirmier': 2, 'medecin': 1 }, 'Garde': { 'infirmier': 1, 'medecin': 1 } },
            'Jeu': { 'Matin': { 'infirmier': 2, 'medecin': 1 }, 'Garde': { 'infirmier': 1, 'medecin': 0 } },
            'Ven': { 'Matin': { 'infirmier': 2, 'medecin': 1 }, 'Garde': { 'infirmier': 1, 'medecin': 1 } },
            'Sam': { 'Matin': { 'infirmier': 1, 'medecin': 1 }, 'Garde': { 'infirmier': 1, 'medecin': 0 } },
            'Dim': { 'Matin': { 'infirmier': 1, 'medecin': 1 }, 'Garde': { 'infirmier': 1, 'medecin': 1 } }
        };
        setDemand(exampleDemand);
        setAvailability({});
        setMinShifts(2);
        setMaxShifts(10);
        setMaxConsecMorning(3);
    };

    const handleSolve = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await axios.post('http://localhost:8000/api/solve/shift-scheduling', {
                candidates: candidates,
                days: days,
                shifts: shifts,
                competences: competences,
                demand: demand,
                availability: availability,
                min_shifts: minShifts,
                max_shifts: maxShifts,
                max_consec_morning: maxConsecMorning,
                time_limit: 30
            });

            if (response.data.status === 'optimal' || response.data.status === 'suboptimal') {
                setResult(response.data);
            } else if (response.data.status === 'infeasible') {
                setError(`Infeasible: ${response.data.messages?.join(', ') || 'No feasible solution'}`);
            } else {
                setError(response.data.message || `Status: ${response.data.status}`);
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Failed to solve');
        } finally {
            setLoading(false);
        }
    };

    const getShiftColor = (shift) => {
        if (shift === 'Matin') return 'bg-blue-500/20 border-blue-500/50 text-blue-300';
        if (shift === 'Garde') return 'bg-purple-500/20 border-purple-500/50 text-purple-300';
        return 'bg-gray-500/20 border-gray-500/50 text-gray-300';
    };

    return (
        <div className="max-w-7xl mx-auto px-4 space-y-8">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                    Shift Scheduling & Hiring
                </h1>
                <p className="text-xl text-text/70">
                    Optimize staff hiring and scheduling - Matin (8AM-2PM) & Garde (2PM-8AM)
                </p>
                <div className="flex gap-3 justify-center">
                    <button onClick={resetAll} className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-400 transition-all flex items-center gap-2">
                        <RotateCcw className="w-4 h-4" />
                        Reset All
                    </button>
                    <button onClick={loadExample} className="px-4 py-2 bg-accent/20 hover:bg-accent/30 border border-accent/50 rounded-lg text-accent transition-all">
                        Load Hospital Example
                    </button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-white">Candidates</h2>
                            <button onClick={addCandidate} className="p-2 bg-accent/20 hover:bg-accent/30 rounded-lg transition-all">
                                <Plus className="w-5 h-5 text-accent" />
                            </button>
                        </div>
                        <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                            {candidates.map((cand, idx) => (
                                <div key={idx} className="glass-card p-3 space-y-2">
                                    <div className="flex gap-2">
                                        <input type="text" placeholder="ID" value={cand.id} onChange={(e) => updateCandidate(idx, 'id', e.target.value)}
                                            className="flex-1 bg-surface/50 border border-white/10 rounded-lg px-2 py-1 text-sm text-text focus:outline-none focus:border-accent/50" />
                                        <input type="number" placeholder="Cost" value={cand.hire_cost} onChange={(e) => updateCandidate(idx, 'hire_cost', e.target.value)}
                                            className="w-24 bg-surface/50 border border-white/10 rounded-lg px-2 py-1 text-sm text-text focus:outline-none focus:border-accent/50" />
                                        <button onClick={() => removeCandidate(idx)} className="p-1 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-all">
                                            <Trash2 className="w-4 h-4 text-red-400" />
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {competences.map(comp => (
                                            <label key={comp} className="flex items-center gap-1 text-xs text-text/70">
                                                <input type="checkbox" checked={cand.qualifications[comp] === 1}
                                                    onChange={(e) => updateQualification(idx, comp, e.target.checked)} className="rounded" />
                                                {comp}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
                        <h2 className="text-xl font-bold text-white mb-4">Parameters</h2>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-text/70 mb-2">Min Shifts</label>
                                    <input type="number" value={minShifts} onChange={(e) => setMinShifts(parseInt(e.target.value) || 0)}
                                        className="w-full bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50" />
                                </div>
                                <div>
                                    <label className="block text-sm text-text/70 mb-2">Max Shifts</label>
                                    <input type="number" value={maxShifts} onChange={(e) => setMaxShifts(parseInt(e.target.value) || 0)}
                                        className="w-full bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-text/70 mb-2">Max Consecutive Morning</label>
                                <input type="number" value={maxConsecMorning} onChange={(e) => setMaxConsecMorning(parseInt(e.target.value) || 0)}
                                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text focus:outline-none focus:border-accent/50" />
                            </div>
                            <div className="flex gap-2">
                                <button onClick={addDay} className="flex-1 px-3 py-2 bg-surface/50 hover:bg-surface/70 rounded-lg text-sm transition-all">Add Day</button>
                                <button onClick={addCompetence} className="flex-1 px-3 py-2 bg-surface/50 hover:bg-surface/70 rounded-lg text-sm transition-all">Add Skill</button>
                            </div>
                            <div className="pt-4 border-t border-white/10">
                                <p className="text-sm text-text/70 mb-2">Shift Times:</p>
                                <div className="space-y-1 text-xs">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded bg-blue-500"></div>
                                        <span className="text-text/70">Matin: 8AM - 2PM</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded bg-purple-500"></div>
                                        <span className="text-text/70">Garde: 2PM - 8AM</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
                        <h2 className="text-xl font-bold text-white mb-4">Demand (Staff Required)</h2>
                        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                            {days.map(day => (
                                <div key={day} className="glass-card p-3">
                                    <h3 className="text-sm font-bold text-accent mb-2">{day}</h3>
                                    <div className="space-y-2">
                                        {shifts.map(shift => (
                                            <div key={shift} className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-2 h-2 rounded ${shift === 'Matin' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                                                    <p className="text-xs text-text/50">{shift}</p>
                                                </div>
                                                <div className="flex gap-2 flex-wrap">
                                                    {competences.map(comp => (
                                                        <input key={comp} type="number" placeholder={comp} value={demand[day]?.[shift]?.[comp] || ''}
                                                            onChange={(e) => updateDemand(day, shift, comp, e.target.value)}
                                                            className="w-16 bg-surface/50 border border-white/10 rounded px-2 py-1 text-xs text-text focus:outline-none focus:border-accent/50" />
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center">
                <button onClick={handleSolve} disabled={loading}
                    className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3">
                    {loading ? (
                        <>
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Solving...
                        </>
                    ) : (
                        <>
                            <Play className="w-6 h-6" />
                            Solve Schedule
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
                                <Users className="w-6 h-6 text-purple-400" />
                                <h3 className="text-sm text-text/70">Total Hired</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">{result.total_hired}</p>
                        </div>
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <DollarSign className="w-6 h-6 text-green-400" />
                                <h3 className="text-sm text-text/70">Total Cost</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">${result.objective}</p>
                        </div>
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <CheckCircle className="w-6 h-6 text-green-400" />
                                <h3 className="text-sm text-text/70">Status</h3>
                            </div>
                            <p className="text-2xl font-bold text-green-400 capitalize">{result.status}</p>
                        </div>
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <Calendar className="w-6 h-6 text-blue-400" />
                                <h3 className="text-sm text-text/70">Shifts Filled</h3>
                            </div>
                            <p className="text-3xl font-bold text-white">{Object.keys(result.assignments).length}</p>
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Competence Breakdown</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {Object.entries(result.competence_counts).map(([comp, count]) => (
                                <div key={comp} className="bg-surface/30 rounded-lg p-3">
                                    <p className="text-sm text-text/70 capitalize">{comp}</p>
                                    <p className="text-2xl font-bold text-white">{count}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <Calendar className="w-6 h-6 text-purple-400" />
                            <h3 className="text-xl font-bold text-white">Schedule Calendar</h3>
                        </div>

                        <div className="space-y-6">
                            {result.hired.map(employee => {
                                const employeeShifts = result.employee_assignments[employee] || [];

                                return (
                                    <div key={employee} className="bg-surface/30 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-4">
                                            <h4 className="text-lg font-bold text-purple-400">{employee}</h4>
                                            <span className="text-sm text-text/50">
                                                {employeeShifts.length} shift{employeeShifts.length !== 1 ? 's' : ''}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-7 gap-2">
                                            {days.map(day => {
                                                const morningShift = employeeShifts.find(s => s === `${day}_Matin`);
                                                const gardeShift = employeeShifts.find(s => s === `${day}_Garde`);
                                                const hasShift = morningShift || gardeShift;
                                                const shiftType = morningShift ? 'Matin' : gardeShift ? 'Garde' : null;

                                                return (
                                                    <div key={day} className="text-center">
                                                        <div className="text-xs text-text/50 mb-1">{day}</div>
                                                        {hasShift ? (
                                                            <div className={`rounded-lg px-2 py-3 border ${getShiftColor(shiftType)} text-xs font-medium`}>
                                                                {shiftType}
                                                                <div className="text-[10px] opacity-70 mt-1">
                                                                    {shiftType === 'Matin' ? '8AM-2PM' : '2PM-8AM'}
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div className="rounded-lg px-2 py-3 bg-surface/20 border border-white/5 text-xs text-text/30">
                                                                Off
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
