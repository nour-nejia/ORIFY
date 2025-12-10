import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, Hexagon } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="relative mt-20 border-t border-white/10 bg-background/50 backdrop-blur-lg">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-accent/20 blur-lg rounded-full group-hover:bg-accent/40 transition-all duration-300"></div>
                                <Hexagon className="w-8 h-8 text-accent relative z-10 transform group-hover:rotate-180 transition-transform duration-700" />
                            </div>
                            <span className="text-xl font-bold tracking-wider text-white">
                                <span className="text-accent">OR</span>IFY
                            </span>
                        </Link>
                        <p className="text-text/50 text-sm leading-relaxed">
                            Next-generation operations research solvers powered by advanced algorithms and futuristic design.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Solvers</h3>
                        <ul className="space-y-2 text-sm text-text/70">
                            <li>
                                <Link to="/solver/production" className="hover:text-accent transition-colors">Production</Link>
                            </li>
                            <li>
                                <Link to="/solver/evacuation" className="hover:text-accent transition-colors">Evacuation</Link>
                            </li>
                            <li>
                                <Link to="/solver/shift-scheduling" className="hover:text-accent transition-colors">Shift Scheduling</Link>
                            </li>
                            <li>
                                <Link to="/solver/network-routing" className="hover:text-accent transition-colors">Network Routing</Link>
                            </li>
                            <li>
                                <Link to="/solver/mission-scheduling" className="hover:text-accent transition-colors">Mission Scheduling</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm text-text/70">
                            <li>
                                <Link to="/documentation" className="hover:text-accent transition-colors">Documentation</Link>
                            </li>
                            <li>
                                <Link to="/api-reference" className="hover:text-accent transition-colors">API Reference</Link>
                            </li>
                            <li>
                                <Link to="/case-studies" className="hover:text-accent transition-colors">Case Studies</Link>
                            </li>
                            <li>
                                <Link to="/support" className="hover:text-accent transition-colors">Support</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social / Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Connect</h3>
                        <div className="flex space-x-4 mb-6">
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent/20 text-text/50 hover:text-accent transition-all">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent/20 text-text/50 hover:text-accent transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent/20 text-text/50 hover:text-accent transition-all">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                        <a
                            href="mailto:contact@orify.tn"
                            className="inline-flex items-center space-x-2 text-sm text-text/70 hover:text-accent transition-colors"
                        >
                            <Mail className="w-4 h-4" />
                            <span>contact@orify.tn</span>
                        </a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-text/30">
                    <p>&copy; {new Date().getFullYear()} ORIFY. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-text/50 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-text/50 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
