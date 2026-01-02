'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
    User,
    Briefcase,
    Award,
    Calendar,
    ArrowRight,
    Download,
    Sparkles,
    Code,
    Smartphone,
    Globe,
    Database,
    CreditCard,
    Zap,
    Upload,
    Camera
} from 'lucide-react';
import { skills, experiences } from '@/data/projects';

const timeline = [
    {
        year: '2019',
        title: 'Started as Web Developer',
        description: 'Began my journey with HTML, CSS, and JavaScript, quickly moving to React'
    },
    {
        year: '2020',
        title: 'Entered Mobile Development',
        description: 'Expanded skills to React Native, building cross-platform mobile applications'
    },
    {
        year: '2021',
        title: 'Full Stack Transition',
        description: 'Added Node.js and MongoDB to become a complete full-stack developer'
    },
    {
        year: '2022',
        title: 'First Play Store App',
        description: 'Published first Android app to Google Play Store - AAT Ride Booking'
    },
    {
        year: '2023',
        title: 'Freelance Success',
        description: 'Completed 30+ projects for clients worldwide with excellent reviews'
    },
    {
        year: '2024',
        title: 'Scaling Up',
        description: 'Taking on bigger projects with multi-vendor platforms and complex integrations'
    }
];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    'Frontend': Code,
    'Mobile': Smartphone,
    'Backend': Globe,
    'Database': Database,
    'Payments': CreditCard,
    'Realtime': Zap,
    'Language': Code,
    'Tools': Zap,
    'Publishing': Smartphone,
};

// Profile Photo Component with Upload & Double-tap Edit
function ProfilePhoto() {
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const [showUploadButton, setShowUploadButton] = useState(true);
    const [lastTapTime, setLastTapTime] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Load saved image from localStorage on mount
    useEffect(() => {
        const savedImage = localStorage.getItem('profileImage');
        if (savedImage) {
            setProfileImage(savedImage);
            setShowUploadButton(false);
        }
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setProfileImage(base64String);
                setShowUploadButton(false);
                // Save to localStorage
                localStorage.setItem('profileImage', base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleDoubleTap = () => {
        const now = Date.now();
        const DOUBLE_TAP_DELAY = 300; // 300ms for double-tap detection

        if (now - lastTapTime < DOUBLE_TAP_DELAY) {
            // Double tap detected - show upload button
            setShowUploadButton(true);
        }
        setLastTapTime(now);
    };

    return (
        <div className="relative aspect-square max-w-md mx-auto">
            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-purple-500/20 rounded-3xl blur-2xl" />

            {/* Main Image Container */}
            <div
                className="relative glass rounded-3xl overflow-hidden p-4 cursor-pointer"
                onClick={handleDoubleTap}
                onDoubleClick={() => setShowUploadButton(true)}
            >
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-500/10 to-purple-500/10 flex items-center justify-center relative">
                    {profileImage ? (
                        <>
                            <Image
                                src={profileImage}
                                alt="Ashiqur Rahman"
                                fill
                                className="object-cover"
                            />
                            {/* Edit overlay on hover/double-tap */}
                            <AnimatePresence>
                                {showUploadButton && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-black/50 flex items-center justify-center"
                                    >
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={handleUploadClick}
                                            className="btn-primary flex items-center gap-2"
                                        >
                                            <Camera className="w-5 h-5" />
                                            Change Photo
                                        </motion.button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </>
                    ) : (
                        <div className="text-center p-8">
                            <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500 to-purple-600 flex items-center justify-center">
                                <span className="text-5xl font-bold text-white">AR</span>
                            </div>
                            {showUploadButton && (
                                <motion.button
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleUploadClick}
                                    className="btn-primary flex items-center gap-2 mx-auto mt-4"
                                >
                                    <Upload className="w-5 h-5" />
                                    Upload Photo
                                </motion.button>
                            )}
                            {!showUploadButton && (
                                <p className="text-muted-foreground text-sm mt-4">
                                    Double-tap to change photo
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
            />

            {/* Floating Stats */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-4"
            >
                <div className="text-2xl font-bold gradient-text">50+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -top-6 -right-6 glass rounded-2xl p-4"
            >
                <div className="text-2xl font-bold gradient-text">5+</div>
                <div className="text-sm text-muted-foreground">Years Exp.</div>
            </motion.div>

            {/* Hint text when image is uploaded */}
            {profileImage && !showUploadButton && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-xs text-muted-foreground mt-4"
                >
                    Double-tap image to edit
                </motion.p>
            )}
        </div>
    );
}

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section */}
            <section className="py-16 relative overflow-hidden">
                <div className="absolute inset-0 animated-gradient opacity-30" />
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

                <div className="container-custom relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                                <User className="w-4 h-4 text-emerald-500" />
                                <span className="text-sm font-medium text-muted-foreground">
                                    About Me
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                                Hi, I'm{' '}
                                <span className="gradient-text">Ashiqur Rahman</span>
                            </h1>

                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                A passionate Full Stack & Mobile App Developer with 5+ years of experience
                                building production-ready applications. I specialize in creating scalable
                                web and mobile solutions that solve real business problems.
                            </p>

                            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                                From <strong className="text-foreground">Uber-like ride booking apps</strong> to
                                <strong className="text-foreground"> e-commerce platforms</strong>, I've worked on
                                diverse projects that have helped businesses grow and succeed.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link href="/contact">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="btn-primary"
                                    >
                                        <Sparkles className="w-5 h-5" />
                                        Let's Work Together
                                    </motion.button>
                                </Link>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-secondary"
                                >
                                    <Download className="w-5 h-5" />
                                    Download Resume
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Profile Image with Upload */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="relative"
                        >
                            <ProfilePhoto />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Experience Highlights */}
            <section className="py-16 bg-gradient-to-b from-transparent via-muted/30 to-transparent">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                            <Briefcase className="w-4 h-4 text-purple-500" />
                            <span className="text-sm font-medium text-muted-foreground">
                                Experience
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            What I've{' '}
                            <span className="gradient-text">Built</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass rounded-3xl p-8 card-hover"
                            >
                                <h3 className="font-bold text-xl mb-3">{exp.title}</h3>
                                <p className="text-muted-foreground mb-4">{exp.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {exp.highlights.map((highlight) => (
                                        <span key={highlight} className="tech-chip">
                                            {highlight}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills Grid */}
            <section className="py-16">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                            <Award className="w-4 h-4 text-amber-500" />
                            <span className="text-sm font-medium text-muted-foreground">
                                Technical Skills
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            My{' '}
                            <span className="gradient-text">Tech Stack</span>
                        </h2>
                    </motion.div>

                    <div className="flex flex-wrap justify-center gap-3">
                        {skills.map((skill, index) => {
                            const Icon = iconMap[skill.category] || Code;
                            return (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.02 }}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    className="glass rounded-2xl px-5 py-3 flex items-center gap-2 cursor-default"
                                >
                                    <Icon className="w-4 h-4 text-emerald-500" />
                                    <span className="font-medium">{skill.name}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-16 bg-gradient-to-b from-transparent via-muted/30 to-transparent">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                            <Calendar className="w-4 h-4 text-blue-500" />
                            <span className="text-sm font-medium text-muted-foreground">
                                Journey
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            My{' '}
                            <span className="gradient-text">Career Timeline</span>
                        </h2>
                    </motion.div>

                    <div className="max-w-3xl mx-auto">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={item.year}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-8 pb-8 last:pb-0"
                            >
                                {/* Timeline Line */}
                                {index !== timeline.length - 1 && (
                                    <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 to-purple-500" />
                                )}

                                {/* Timeline Dot */}
                                <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-purple-600 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-white" />
                                </div>

                                {/* Content */}
                                <div className="glass rounded-2xl p-6">
                                    <div className="text-sm font-bold text-emerald-500 mb-1">{item.year}</div>
                                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass rounded-3xl p-8 md:p-12 text-center"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">
                            Ready to Work{' '}
                            <span className="gradient-text">Together?</span>
                        </h3>
                        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                            I'm always excited to take on new challenges. Let's discuss your project
                            and see how I can help bring your ideas to life.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/contact">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-primary text-base px-8 py-4"
                                >
                                    <Sparkles className="w-5 h-5" />
                                    Get In Touch
                                </motion.button>
                            </Link>
                            <Link href="/projects">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-secondary text-base px-8 py-4"
                                >
                                    View My Work
                                    <ArrowRight className="w-5 h-5" />
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
