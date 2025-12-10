import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Hexagon, Zap, Globe, Cpu } from 'lucide-react';

export default function About() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12 space-y-20">

            {/* Header Section */}
            <div className="text-center space-y-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block relative"
                >
                    <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full"></div>
                    <Hexagon className="w-20 h-20 text-accent relative z-10 mx-auto" strokeWidth={1.5} />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight text-white"
                >
                    ORIFY
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-2xl md:text-3xl font-light text-transparent bg-clip-text bg-gradient-to-r from-accent to-teal-400"
                >
                    Simplify complexity
                </motion.p>
            </div>

            {/* Content Section */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 text-lg text-text/80 leading-relaxed"
            >
                <div className="glass-card p-8 space-y-4">
                    <div className="flex items-center space-x-3 mb-2">
                        <Cpu className="w-6 h-6 text-accent" />
                        <h3 className="text-xl font-semibold text-white">Advanced Intelligence</h3>
                    </div>
                    <p>
                        ORIFY is a cutting-edge platform designed to bridge the gap between complex operational research problems and actionable solutions. We leverage advanced algorithms to optimize production, transport, and scheduling, empowering businesses to make data-driven decisions with confidence.
                    </p>
                </div>

                <div className="glass-card p-8 space-y-4">
                    <div className="flex items-center space-x-3 mb-2">
                        <Globe className="w-6 h-6 text-teal-400" />
                        <h3 className="text-xl font-semibold text-white">Global Scalability</h3>
                    </div>
                    <p>
                        Our mission is to democratize access to high-performance optimization tools through an intuitive, futuristic interface. Whether you are streamlining logistics or maximizing resources, ORIFY provides the precision and speed you need to stay ahead in a fast-paced world.
                    </p>
                </div>
            </motion.div>

            {/* Stats / Features - Optional Polish */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="grid grid-cols-3 gap-4 text-center border-t border-white/10 pt-12"
            >
                <div>
                    <div className="text-3xl font-bold text-white mb-1">99.9%</div>
                    <div className="text-sm text-text/50 uppercase tracking-widest">Accuracy</div>
                </div>
                <div>
                    <div className="text-3xl font-bold text-white mb-1">Real-time</div>
                    <div className="text-sm text-text/50 uppercase tracking-widest">Processing</div>
                </div>
                <div>
                    <div className="text-3xl font-bold text-white mb-1">Secure</div>
                    <div className="text-sm text-text/50 uppercase tracking-widest">Infrastructure</div>
                </div>
            </motion.div>

        </div>
    );
}
