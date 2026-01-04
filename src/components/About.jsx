import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-dark relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            We Turn Complex Problems into <span className="text-accent">Scalable Systems</span>.
                        </h2>
                        <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                            We are not just web developers; we are System Architects who understand that a website is just one part of a larger business engine.
                        </p>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Our approach combines advanced web technologies, AI integration, and core business logic to build systems that automate operations, reduce manual work, and drive long-term growth. From interactive front-end experiences to robust back-end architectures, we build for the future.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-accent/40 transition-colors">
                                <h3 className="text-xl font-semibold text-white mb-2">Global Reach</h3>
                                <p className="text-gray-400 text-sm">Working with clients across USA, Europe, and Middle East.</p>
                            </div>
                            <div className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-accent/40 transition-colors">
                                <h3 className="text-xl font-semibold text-white mb-2">Long-term Partnership</h3>
                                <p className="text-gray-400 text-sm">Building relationships and sustainable growth, not just projects.</p>
                            </div>
                            <div className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-accent/40 transition-colors sm:col-span-2">
                                <h3 className="text-xl font-semibold text-white mb-2">Results-Driven</h3>
                                <p className="text-gray-400 text-sm">Focused on outcomes that matter to your business: Revenue, Efficiency, and Scale.</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative z-10 bg-gradient-to-br from-gray-800 to-black p-1 rounded-2xl rotate-3 shadow-2xl shadow-accent/10">
                            <div className="bg-dark p-8 rounded-xl border border-white/5">
                                <div className="space-y-4 font-mono text-sm">
                                    <div className="flex items-center space-x-2 text-gray-500">
                                        <div className="w-3 h-3 rounded-full bg-red-500" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                        <div className="w-3 h-3 rounded-full bg-green-500" />
                                    </div>
                                    <div className="text-primary">
                                        <span className="text-purple-400">const</span> <span className="text-yellow-300">partnership</span> = <span className="text-purple-400">new</span> <span className="text-accent">GrowthSystem</span>();
                                    </div>
                                    <div>
                                        <span className="text-purple-400">partnership</span>.<span className="text-blue-400">deliver</span>({'{'}
                                        <div className="pl-4 text-green-300">
                                            strategy: <span className="text-orange-300">"Data-Driven"</span>,<br />
                                            systems: <span className="text-orange-300">"Automated & Scalable"</span>,<br />
                                            outcome: <span className="text-orange-300">"Global Impact"</span>
                                        </div>
                                        {'}'});
                                    </div>
                                    <div>
                                        <span className="text-purple-400">await</span> <span className="text-purple-400">partnership</span>.<span className="text-blue-400">scale</span>();
                                    </div>
                                    <div className="text-gray-500 animate-pulse">// Results Live & Growing </div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-accent/20 blur-[100px] -z-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
