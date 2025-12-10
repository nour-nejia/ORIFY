import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Plus, Trash2, Play, RefreshCw, AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function ProductionSolver() {
    // State for Resources
    const [resources, setResources] = useState([
        { id: 1, name: 'Essence', amount: 100 },
        { id: 2, name: 'Additif', amount: 90 }
    ]);

    // State for Products
    const [products, setProducts] = useState([
        { id: 1, name: 'Product A', profit: 50, requirements: { 1: 2, 2: 4 } },
        { id: 2, name: 'Product B', profit: 40, requirements: { 1: 3, 2: 3 } }
    ]);

    const [result, setResult] = useState(null);
    const [isSolving, setIsSolving] = useState(false);

    // Handlers for Resources
    const addResource = () => {
        const newId = Math.max(0, ...resources.map(r => r.id)) + 1;
        setResources([...resources, { id: newId, name: `Resource ${newId}`, amount: 0 }]);
    };

    const removeResource = (id) => {
        setResources(resources.filter(r => r.id !== id));
        // Provide feedback or cleanup requirements
    };

    const updateResource = (id, field, value) => {
        setResources(resources.map(r => r.id === id ? { ...r, [field]: value } : r));
    };

    // Handlers for Products
    const addProduct = () => {
        const newId = Math.max(0, ...products.map(p => p.id)) + 1;
        setProducts([...products, { id: newId, name: `Product ${String.fromCharCode(64 + newId)}`, profit: 0, requirements: {} }]);
    };

    const removeProduct = (id) => {
        setProducts(products.filter(p => p.id !== id));
    };

    const updateProduct = (id, field, value) => {
        setProducts(products.map(p => p.id === id ? { ...p, [field]: value } : p));
    };

    const updateRequirement = (productId, resourceId, value) => {
        setProducts(products.map(p => {
            if (p.id === productId) {
                return {
                    ...p,
                    requirements: { ...p.requirements, [resourceId]: parseFloat(value) || 0 }
                };
            }
            return p;
        }));
    };

    // Reset All
    const resetAll = () => {
        setResources([
            { id: 1, name: 'Essence', amount: 100 },
            { id: 2, name: 'Additif', amount: 90 }
        ]);
        setProducts([
            { id: 1, name: 'Product A', profit: 50, requirements: { 1: 2, 2: 4 } },
            { id: 2, name: 'Product B', profit: 40, requirements: { 1: 3, 2: 3 } }
        ]);
        setResult(null);
    };

    // Load Factory Example
    const loadExample = () => {
        setResources([
            { id: 1, name: 'Steel', amount: 500 },
            { id: 2, name: 'Plastic', amount: 300 },
            { id: 3, name: 'Labor Hours', amount: 200 }
        ]);
        setProducts([
            { id: 1, name: 'Widget A', profit: 120, requirements: { 1: 5, 2: 3, 3: 2 } },
            { id: 2, name: 'Widget B', profit: 90, requirements: { 1: 3, 2: 4, 3: 1.5 } },
            { id: 3, name: 'Widget C', profit: 150, requirements: { 1: 7, 2: 2, 3: 3 } }
        ]);
        setResult(null);
    };

    // Mock Solver
    const handleSolve = () => {
        setIsSolving(true);

        // Simulate API delay
        setTimeout(() => {
            // Mock result (simple logic for demo: proportional to profit)
            const mockQuantities = products.map(p => ({
                name: p.name,
                quantity: Math.floor(Math.random() * 50) + 10,
                profit: 0 // calculated below
            }));

            mockQuantities.forEach(q => {
                const product = products.find(p => p.name === q.name);
                q.profit = q.quantity * product.profit;
            });

            const totalProfit = mockQuantities.reduce((sum, item) => sum + item.profit, 0);

            setResult({
                status: 'Optimal',
                totalProfit: totalProfit,
                quantities: mockQuantities
            });
            setIsSolving(false);
        }, 1500);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 pb-20 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Production</h1>
                    <p className="text-text/70 mt-1">Optimize your production plan to maximize profit</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={resetAll}
                        className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-400 transition-all text-sm flex items-center gap-2"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset All
                    </button>
                    <button
                        onClick={loadExample}
                        className="px-4 py-2 bg-accent/20 hover:bg-accent/30 border border-accent/50 rounded-lg text-accent transition-all text-sm"
                    >
                        Load Factory Example
                    </button>
                    {result && (
                        <button
                            onClick={() => setResult(null)}
                            className="flex items-center space-x-2 text-accent hover:text-white transition-colors"
                        >
                            <RefreshCw className="w-4 h-4" />
                            <span>Clear Results</span>
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* INPUT SECTION */}
                <div className="space-y-8">

                    {/* Resources */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-6 space-y-4"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-xl font-semibold text-white flex items-center">
                                <div className="w-2 h-8 bg-blue-500 rounded-sm mr-3"></div>
                                Resources
                            </h2>
                            <button
                                onClick={addResource}
                                className="p-2 rounded-full bg-white/5 hover:bg-accent/20 text-accent transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-3">
                            {resources.map((resource) => (
                                <motion.div
                                    key={resource.id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="flex items-center space-x-3 bg-background/30 p-3 rounded-lg border border-white/5"
                                >
                                    <input
                                        type="text"
                                        value={resource.name}
                                        onChange={(e) => updateResource(resource.id, 'name', e.target.value)}
                                        className="flex-1 bg-transparent border-none focus:ring-0 text-text placeholder-text/30"
                                        placeholder="Name"
                                    />
                                    <div className="flex items-center space-x-2 bg-black/20 rounded px-2">
                                        <span className="text-xs text-text/50">Qty:</span>
                                        <input
                                            type="number"
                                            value={resource.amount}
                                            onChange={(e) => updateResource(resource.id, 'amount', parseFloat(e.target.value))}
                                            className="w-20 bg-transparent border-none focus:ring-0 text-right text-accent font-mono"
                                        />
                                    </div>
                                    <button
                                        onClick={() => removeResource(resource.id)}
                                        className="text-text/30 hover:text-error transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Products */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card p-6 space-y-4"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-xl font-semibold text-white flex items-center">
                                <div className="w-2 h-8 bg-teal-500 rounded-sm mr-3"></div>
                                Products
                            </h2>
                            <button
                                onClick={addProduct}
                                className="p-2 rounded-full bg-white/5 hover:bg-accent/20 text-accent transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {products.map((product) => (
                                <motion.div
                                    key={product.id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="bg-background/30 p-4 rounded-xl border border-white/5 space-y-3"
                                >
                                    <div className="flex items-center justify-between">
                                        <input
                                            type="text"
                                            value={product.name}
                                            onChange={(e) => updateProduct(product.id, 'name', e.target.value)}
                                            className="bg-transparent font-medium text-white border-none focus:ring-0 p-0 w-1/2"
                                            placeholder="Product Name"
                                        />
                                        <div className="flex items-center space-x-2 bg-black/20 rounded px-2 py-1">
                                            <span className="text-xs text-text/50">Profit:</span>
                                            <span className="text-success">$</span>
                                            <input
                                                type="number"
                                                value={product.profit}
                                                onChange={(e) => updateProduct(product.id, 'profit', parseFloat(e.target.value))}
                                                className="w-16 bg-transparent border-none focus:ring-0 text-right text-success font-bold font-mono"
                                            />
                                        </div>
                                        <button
                                            onClick={() => removeProduct(product.id)}
                                            className="text-text/30 hover:text-error transition-colors ml-2"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
                                        <p className="col-span-2 text-xs text-text/50 uppercase tracking-wider mb-1">Resource Requirements</p>
                                        {resources.map(resource => (
                                            <div key={resource.id} className="flex items-center justify-between text-sm bg-white/5 rounded px-2 py-1">
                                                <span className="truncate max-w-[80px] text-text/70">{resource.name}</span>
                                                <input
                                                    type="number"
                                                    value={product.requirements[resource.id] || 0}
                                                    onChange={(e) => updateRequirement(product.id, resource.id, e.target.value)}
                                                    className="w-12 bg-transparent text-right border-none focus:ring-0 text-white font-mono"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSolve}
                        disabled={isSolving}
                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center space-x-3 transition-all
                ${isSolving
                                ? 'bg-surface/50 cursor-not-allowed text-text/50'
                                : 'bg-gradient-to-r from-primary to-accent hover:shadow-[0_0_30px_rgba(33,150,243,0.4)] text-white'
                            }`}
                    >
                        {isSolving ? (
                            <>
                                <RefreshCw className="w-5 h-5 animate-spin" />
                                <span>Optimizing...</span>
                            </>
                        ) : (
                            <>
                                <Play className="w-5 h-5 fill-current" />
                                <span>Optimize Production</span>
                            </>
                        )}
                    </motion.button>
                </div>

                {/* RESULTS SECTION */}
                <div className="lg:pl-8">
                    <AnimatePresence mode="wait">
                        {!result ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-full flex flex-col items-center justify-center p-12 text-center text-text/30 border-2 border-dashed border-white/5 rounded-2xl"
                            >
                                <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                    <Play className="w-10 h-10 ml-1" />
                                </div>
                                <p className="text-lg font-medium">Ready to Solve</p>
                                <p className="max-w-xs mt-2 text-sm">Define your resources and products, then click Optimize to see the best production plan.</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-6"
                            >
                                {/* Summary Card */}
                                <div className="glass-card p-6 border-l-4 border-l-success relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-32 bg-success/10 blur-[60px] rounded-full -translate-y-1/2 translate-x-1/2"></div>

                                    <div className="relative z-10">
                                        <div className="flex items-center space-x-2 text-success mb-2">
                                            <CheckCircle2 className="w-5 h-5" />
                                            <span className="font-bold uppercase tracking-wide text-sm">Optimal Solution Found</span>
                                        </div>
                                        <div className="mt-4">
                                            <span className="text-text/70 text-sm">Total Profit</span>
                                            <div className="text-4xl font-bold text-white mt-1">
                                                ${result.totalProfit.toLocaleString()}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Chart */}
                                <div className="glass-card p-6 h-[400px]">
                                    <h3 className="text-lg font-semibold text-white mb-6">Production Quantities</h3>
                                    <ResponsiveContainer width="100%" height="90%">
                                        <BarChart data={result.quantities}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                            <XAxis
                                                dataKey="name"
                                                stroke="#b8d4f0"
                                                tick={{ fill: '#b8d4f0', opacity: 0.7 }}
                                                axisLine={false}
                                                tickLine={false}
                                            />
                                            <YAxis
                                                stroke="#b8d4f0"
                                                tick={{ fill: '#b8d4f0', opacity: 0.7 }}
                                                axisLine={false}
                                                tickLine={false}
                                            />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#132f4c', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                                itemStyle={{ color: '#fff' }}
                                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                            />
                                            <Bar dataKey="quantity" radius={[4, 4, 0, 0]}>
                                                {result.quantities.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2196f3' : '#1976d2'} />
                                                ))}
                                            </Bar>d
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
