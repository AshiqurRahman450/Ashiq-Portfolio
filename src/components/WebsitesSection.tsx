'use client';

import { motion } from 'framer-motion';
import { Globe, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { websites } from '@/data/projects';
import WebsiteCard from './WebsiteCard';

export default function WebsitesSection() {
    return (
        <section className="section relative overflow-hidden bg-gradient-to-b from-transparent via-muted/30 to-transparent">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-purple-500/5 via-transparent to-emerald-500/5 rounded-full blur-3xl" />

            <div className="container-custom relative">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                        <Globe className="w-4 h-4 text-purple-500" />
                        <span className="text-sm font-medium text-muted-foreground">
                            Web Development
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        Websites & {' '}
                        <span className="gradient-text">Web Applications</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Business websites, landing pages, and admin-powered platforms built with
                        React & Next.js. Each project is SEO-optimized and conversion-focused.
                    </p>
                </motion.div>

                {/* Websites Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {websites.map((website, index) => (
                        <motion.div
                            key={website.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <WebsiteCard website={website} />
                        </motion.div>
                    ))}
                </div>

                {/* View All Link */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-center mt-12"
                >
                    <Link href="/projects?filter=website">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="btn-secondary inline-flex items-center gap-2"
                        >
                            View All Websites
                            <ArrowRight className="w-4 h-4" />
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
