'use client';

import { motion } from 'framer-motion';
import { Code, Database, Smartphone, CreditCard, Server, Cloud, Wrench } from 'lucide-react';

const skillCategories = [
    {
        title: 'Frontend',
        icon: Code,
        skills: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        color: 'emerald'
    },
    {
        title: 'Mobile',
        icon: Smartphone,
        skills: ['React Native', 'Expo', 'React Native CLI', 'Android Studio', 'App Store/Play Store'],
        color: 'purple'
    },
    {
        title: 'Backend',
        icon: Server,
        skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.io', 'JWT Auth'],
        color: 'blue'
    },
    {
        title: 'Database',
        icon: Database,
        skills: ['MongoDB', 'MySQL', 'Firebase', 'Redis', 'Mongoose ODM'],
        color: 'amber'
    },
    {
        title: 'Payments',
        icon: CreditCard,
        skills: ['Razorpay', 'Stripe', 'PayPal', 'UPI Integration', 'Subscription Billing'],
        color: 'rose'
    },
    {
        title: 'DevOps & Tools',
        icon: Wrench,
        skills: ['Git', 'GitHub Actions', 'Vercel', 'DigitalOcean', 'Docker'],
        color: 'cyan'
    },
];

const colorVariants: Record<string, { bg: string; icon: string }> = {
    emerald: { bg: 'from-emerald-500/10 to-emerald-500/5', icon: 'text-emerald-500' },
    purple: { bg: 'from-purple-500/10 to-purple-500/5', icon: 'text-purple-500' },
    blue: { bg: 'from-blue-500/10 to-blue-500/5', icon: 'text-blue-500' },
    amber: { bg: 'from-amber-500/10 to-amber-500/5', icon: 'text-amber-500' },
    rose: { bg: 'from-rose-500/10 to-rose-500/5', icon: 'text-rose-500' },
    cyan: { bg: 'from-cyan-500/10 to-cyan-500/5', icon: 'text-cyan-500' },
};

export default function SkillsSection() {
    return (
        <section className="section relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1/3 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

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
                        <Cloud className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-medium text-muted-foreground">
                            Technical Expertise
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        Skills &{' '}
                        <span className="gradient-text">Technologies</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        A comprehensive toolkit for building modern web and mobile applications.
                        From frontend to deployment, I've got you covered.
                    </p>
                </motion.div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="glass rounded-3xl p-8 card-hover h-full">
                                {/* Category Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorVariants[category.color].bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                        <category.icon className={`w-6 h-6 ${colorVariants[category.color].icon}`} />
                                    </div>
                                    <h3 className="font-bold text-xl">{category.title}</h3>
                                </div>

                                {/* Skills List */}
                                <div className="space-y-3">
                                    {category.skills.map((skill, skillIndex) => (
                                        <motion.div
                                            key={skill}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.3, delay: index * 0.1 + skillIndex * 0.05 }}
                                            className="flex items-center gap-3"
                                        >
                                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-purple-500`} />
                                            <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                                                {skill}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
