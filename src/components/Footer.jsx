import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-black py-12 md:py-20 border-t border-white/5 relative overflow-hidden">
            {/* Decorative Top Gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-2 space-y-6">
                        <a href="#" className="text-3xl font-bold tracking-tighter text-white block">
                            Dev<span className="text-primary">Arch</span>.
                        </a>
                        <p className="text-gray-400 max-w-sm leading-relaxed">
                            Engineering scalable, AI-driven digital systems for forward-thinking businesses worldwide.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="p-2 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-primary transition-all duration-300"><FaGithub size={18} /></a>
                            <a href="#" className="p-2 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-primary transition-all duration-300"><FaLinkedin size={18} /></a>
                            <a href="#" className="p-2 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-primary transition-all duration-300"><FaTwitter size={18} /></a>
                        </div>
                    </div>

                    {/* Links Column */}
                    <div className="space-y-6">
                        <h4 className="text-white font-bold text-lg">Platform</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#services" className="hover:text-primary transition-colors">Capabilities</a></li>
                            <li><a href="#projects" className="hover:text-primary transition-colors">Case Studies</a></li>
                            <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div className="space-y-6">
                        <h4 className="text-white font-bold text-lg">Legal</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
                    <div className="text-gray-600 text-sm mb-4 md:mb-0">
                        © {new Date().getFullYear()} DevArch Systems. All rights reserved.
                    </div>

                    <button
                        onClick={scrollToTop}
                        className="flex items-center text-sm font-semibold text-gray-400 hover:text-accent transition-colors group"
                    >
                        Back to Top <FaArrowUp className="ml-2 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
