import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { value: '100%', label: 'Systems Deployed Live', sub: 'Production-ready code' },
    { value: '45%', label: 'Avg. Efficiency Gain', sub: 'Through automation' },
    { value: '99.9%', label: 'Uptime Reliability', sub: 'For critical platforms' },
    { value: 'Global', label: 'Client Base', sub: 'USA, EU, & Middle East' },
];

const Proof = () => {
    return (
        <section className="py-20 bg-dark-card border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="space-y-2"
                        >
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                {stat.value}
                            </div>
                            <div className="text-accent font-medium text-lg">{stat.label}</div>
                            <div className="text-gray-500 text-sm">{stat.sub}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Proof;
