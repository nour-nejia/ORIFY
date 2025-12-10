import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 glass border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-xl font-bold text-accent">ORIFY</Link>
                    </div>
                    <div className="flex space-x-4">
                        <Link to="/" className="text-text hover:text-accent transition-colors">Home</Link>
                        <Link to="/problems" className="text-text hover:text-accent transition-colors">Solvers</Link>
                        <Link to="/about" className="text-text hover:text-accent transition-colors">About</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
