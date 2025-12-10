import { motion } from 'framer-motion';
import { Mail, MessageCircle, Book, FileQuestion, Send } from 'lucide-react';
import { useState } from 'react';

export default function Support() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        alert('Thank you for contacting us! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const supportOptions = [
        {
            icon: Book,
            title: 'Documentation',
            description: 'Browse our comprehensive guides and tutorials',
            link: '/documentation',
            color: 'blue'
        },
        {
            icon: FileQuestion,
            title: 'FAQ',
            description: 'Find answers to commonly asked questions',
            link: '#faq',
            color: 'green'
        },
        {
            icon: MessageCircle,
            title: 'Community Forum',
            description: 'Connect with other users and share knowledge',
            link: '#forum',
            color: 'purple'
        },
        {
            icon: Mail,
            title: 'Email Support',
            description: 'Get help directly from our support team',
            link: '#contact',
            color: 'orange'
        }
    ];

    const faqs = [
        {
            question: 'How do I get started with ORIFY?',
            answer: 'Start by installing the required dependencies (Node.js, Python, Gurobi), then follow our Quick Start guide in the documentation. You can run the backend with `uvicorn productionPL:app --reload` and the frontend with `npm run dev`.'
        },
        {
            question: 'Do I need a Gurobi license?',
            answer: 'Yes, ORIFY uses Gurobi Optimizer which requires a valid license. Academic users can get free licenses, and commercial licenses are available from Gurobi\'s website.'
        },
        {
            question: 'Can I use ORIFY for commercial projects?',
            answer: 'Yes, ORIFY can be used for commercial projects. However, ensure you have the appropriate Gurobi license for commercial use.'
        },
        {
            question: 'What solvers are available?',
            answer: 'ORIFY currently offers 5 specialized solvers: Production Optimizer, Evacuation Solver, Shift Scheduling, Mission Scheduling, and Network Routing.'
        },
        {
            question: 'How do I report a bug?',
            answer: 'You can report bugs by contacting us through the support form below or by emailing contact@orify.tn with details about the issue.'
        },
        {
            question: 'Is there an API rate limit?',
            answer: 'Currently, there are no rate limits on the API. However, we recommend implementing your own rate limiting in production environments.'
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                    Support Center
                </h1>
                <p className="text-xl text-text/70 max-w-2xl mx-auto">
                    Get help with ORIFY - We're here to assist you
                </p>
            </motion.div>

            {/* Support Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {supportOptions.map((option, idx) => {
                    const Icon = option.icon;
                    return (
                        <motion.a
                            key={idx}
                            href={option.link}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + idx * 0.1 }}
                            className="glass-card p-6 text-center space-y-4 hover:border-accent/50 transition-all group"
                        >
                            <div className="flex justify-center">
                                <div className={`p-4 rounded-xl bg-${option.color}-500/20 group-hover:scale-110 transition-transform`}>
                                    <Icon className={`w-8 h-8 text-${option.color}-400`} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-2">{option.title}</h3>
                                <p className="text-sm text-text/70">{option.description}</p>
                            </div>
                        </motion.a>
                    );
                })}
            </div>

            {/* FAQ Section */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="space-y-6" id="faq">
                <h2 className="text-3xl font-bold text-white text-center">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 + idx * 0.05 }}
                            className="glass-card p-6"
                        >
                            <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                            <p className="text-text/70">{faq.answer}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="glass-card p-8" id="contact">
                <div className="max-w-2xl mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white mb-2">Contact Support</h2>
                        <p className="text-text/70">Can't find what you're looking for? Send us a message</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-white mb-2">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all"
                                    placeholder="Your name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all"
                                    placeholder="your.email@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-white mb-2">Subject</label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all"
                                placeholder="How can we help?"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-white mb-2">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="6"
                                className="w-full bg-surface/50 border border-white/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all resize-none"
                                placeholder="Describe your issue or question..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-accent to-blue-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg hover:shadow-accent/50 transition-all flex items-center justify-center gap-2"
                        >
                            <Send className="w-5 h-5" />
                            Send Message
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-white/10 text-center">
                        <p className="text-text/70 mb-2">Or email us directly at:</p>
                        <a href="mailto:contact@orify.tn" className="text-accent hover:text-white transition-colors font-semibold">
                            contact@orify.tn
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
