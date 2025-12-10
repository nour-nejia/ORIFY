import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
    return (
        <div className="min-h-screen bg-background text-text font-sans overflow-hidden flex flex-col">
            <Navbar />

            <main className="relative z-10 container mx-auto px-4 py-8 animate-fade-in flex-grow">
                <Outlet />
            </main>

            <div className="relative z-10">
                <Footer />
            </div>

            {/* Animated Background */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[100px] animate-pulse delay-700"></div>
                <div className="absolute top-[20%] right-[30%] w-[30%] h-[30%] rounded-full bg-surface/10 blur-[80px]"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
            </div>
        </div>
    );
}
