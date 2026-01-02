'use client';

import { motion } from 'framer-motion';
import {
    CheckCircle2,
    Rocket,
    Shield,
    Headphones,
    Zap,
    Award,
    Sparkles
} from 'lucide-react';
import Link from 'next/link';

const reasons = [
    {
        icon: Rocket,
        title: 'Real Production Apps',
        description: 'Not just demos - actual apps used by real users daily. Proven track record of delivering functional, scalable solutions.',
        color: 'emerald'
    },
    {
        icon: Award,
        title: 'Google Play Published',
        description: 'Experience with the entire lifecycle from development to publishing on Google Play Store with proper optimization.',
        color: 'purple'
    },
    {
        icon: Shield,
        title: 'Secure Payments',
        description: 'Expert integration of Razorpay, Stripe, and other payment gateways with proper security and compliance standards.',
        color: 'blue'
    },
    {
        icon: Zap,
        title: 'Scalable Backend',
        description: 'Node.js and MongoDB architectures built to handle growth, with proper API design and database optimization.',
        color: 'amber'
    },
    {
        icon: Headphones,
        title: 'Long-term Support',
        description: 'Committed to post-launch support and maintenance. Your success is my success - I\'m here for the long haul.',
        color: 'rose'
    },
    {
        icon: CheckCircle2,
        title: 'Clean Code Quality',
        description: 'Well-documented, maintainable code following best practices. Easy handoff and future development.',
        color: 'cyan'
    },
];

const colorVariants: Record<string, string> = {
    emerald: 'from-emerald-500/20 to-emerald-500/5 text-emerald-600 dark:text-emerald-400',
    purple: 'from-purple-500/20 to-purple-500/5 text-purple-600 dark:text-purple-400',
    blue: 'from-blue-500/20 to-blue-500/5 text-blue-600 dark:text-blue-400',
    amber: 'from-amber-500/20 to-amber-500/5 text-amber-600 dark:text-amber-400',
    rose: 'from-rose-500/20 to-rose-500/5 text-rose-600 dark:text-rose-400',
    cyan: 'from-cyan-500/20 to-cyan-500/5 text-cyan-600 dark:text-cyan-400',
};

export default function WhyChooseMe() {
    return (
        <section className="section relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 animated-gradient opacity-30" />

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
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span className="text-sm font-medium text-muted-foreground">
                            Why Work With Me
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        Why{' '}
                        <span className="gradient-text">Choose Me</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        More than just code - I deliver complete solutions that drive real business results.
                        Here's what sets me apart from the rest.
                    </p>
                </motion.div>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {reasons.map((reason, index) => (
                        <motion.div
                            key={reason.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="glass rounded-3xl p-8 card-hover h-full">
                                {/* Icon */}
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorVariants[reason.color]} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <reason.icon className="w-7 h-7" />
                                </div>

                                {/* Content */}
                                <h3 className="font-bold text-xl mb-3">{reason.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {reason.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="text-center mt-16"
                >
                    <div className="glass rounded-3xl p-8 md:p-12 max-w-3xl mx-auto">
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">
                            Ready to Build Something{' '}
                            <span className="gradient-text">Amazing?</span>
                        </h3>
                        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                            Let's discuss your project and see how we can work together to create
                            something exceptional.
                        </p>
                        <Link href="/contact">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="btn-primary text-base px-8 py-4"
                            >
                                <Sparkles className="w-5 h-5" />
                                Let's Build Your Idea
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
