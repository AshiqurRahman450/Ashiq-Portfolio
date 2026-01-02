'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Plus, Trash2, Edit3 } from 'lucide-react';
import { FaGooglePlay, FaMobileAlt, FaRocket, FaStar, FaCamera, FaUpload } from 'react-icons/fa';
import { HiSparkles, HiPhotograph } from 'react-icons/hi';
import { BiCodeAlt } from 'react-icons/bi';
import { MobileApp } from '@/data/projects';

interface MobileAppCardProps {
    app: MobileApp;
    index?: number;
}

export default function MobileAppCard({ app, index = 0 }: MobileAppCardProps) {
    const [showModal, setShowModal] = useState(false);
    const [currentScreenshot, setCurrentScreenshot] = useState(0);
    const [isEditMode, setIsEditMode] = useState(false);
    const [logoError, setLogoError] = useState(false);

    // Custom images from localStorage
    const [customLogo, setCustomLogo] = useState<string | null>(null);
    const [customScreenshots, setCustomScreenshots] = useState<string[]>([]);

    const logoInputRef = useRef<HTMLInputElement>(null);
    const screenshotInputRef = useRef<HTMLInputElement>(null);

    // Load saved images from localStorage on mount
    useEffect(() => {
        const savedLogo = localStorage.getItem(`app-logo-${app.id}`);
        const savedScreenshots = localStorage.getItem(`app-screenshots-${app.id}`);

        if (savedLogo) setCustomLogo(savedLogo);
        if (savedScreenshots) setCustomScreenshots(JSON.parse(savedScreenshots));
    }, [app.id]);

    // Get display logo (custom or default)
    const displayLogo = customLogo || app.logo;

    // Get display screenshots (custom or default)
    const displayScreenshots = customScreenshots.length > 0 ? customScreenshots : app.screenshots;

    // 3D Tilt Effect
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    // Handle logo upload
    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64 = reader.result as string;
                setCustomLogo(base64);
                localStorage.setItem(`app-logo-${app.id}`, base64);
            };
            reader.readAsDataURL(file);
        }
    };

    // Handle screenshot upload
    const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64 = reader.result as string;
                const newScreenshots = [...customScreenshots, base64];
                setCustomScreenshots(newScreenshots);
                localStorage.setItem(`app-screenshots-${app.id}`, JSON.stringify(newScreenshots));
            };
            reader.readAsDataURL(file);
        }
    };

    // Remove screenshot
    const removeScreenshot = (index: number) => {
        const newScreenshots = customScreenshots.filter((_, i) => i !== index);
        setCustomScreenshots(newScreenshots);
        if (newScreenshots.length > 0) {
            localStorage.setItem(`app-screenshots-${app.id}`, JSON.stringify(newScreenshots));
        } else {
            localStorage.removeItem(`app-screenshots-${app.id}`);
        }
        if (currentScreenshot >= newScreenshots.length) {
            setCurrentScreenshot(Math.max(0, newScreenshots.length - 1));
        }
    };

    // Remove logo
    const removeLogo = () => {
        setCustomLogo(null);
        localStorage.removeItem(`app-logo-${app.id}`);
    };

    const nextScreenshot = () => {
        setCurrentScreenshot((prev) => (prev + 1) % displayScreenshots.length);
    };

    const prevScreenshot = () => {
        setCurrentScreenshot((prev) => (prev - 1 + displayScreenshots.length) % displayScreenshots.length);
    };

    // Card animation variants
    const cardVariants = {
        hidden: { opacity: 0, rotateY: -45, scale: 0.9 },
        visible: (i: number) => ({
            opacity: 1,
            rotateY: 0,
            scale: 1,
            transition: { delay: i * 0.1, duration: 0.5, type: "spring", stiffness: 100 }
        }),
        hover: { scale: 1.02, transition: { duration: 0.3 } }
    };

    return (
        <>
            <motion.div
                ref={cardRef}
                custom={index}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true, margin: "-50px" }}
                variants={cardVariants}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="group perspective-1000"
            >
                <motion.div className="glass rounded-3xl p-6 h-full flex flex-col relative overflow-hidden">
                    {/* Edit Mode Toggle */}
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsEditMode(!isEditMode)}
                        className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isEditMode ? 'bg-emerald-500 text-white' : 'glass hover:bg-muted'
                            }`}
                    >
                        <Edit3 className="w-4 h-4" />
                    </motion.button>

                    {/* Sparkle Effect */}
                    <motion.div
                        className="absolute top-4 left-4 opacity-0 group-hover:opacity-100"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                        <HiSparkles className="w-4 h-4 text-yellow-400" />
                    </motion.div>

                    {/* App Icon & Header */}
                    <div className="flex items-start gap-4 mb-4 relative z-10">
                        <div className="relative">
                            <motion.div
                                className="relative w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-500/20 to-purple-500/20 flex items-center justify-center shrink-0"
                                whileHover={{ scale: 1.05 }}
                            >
                                {!logoError && (
                                    <Image
                                        src={displayLogo}
                                        alt={app.name}
                                        fill
                                        className="object-cover"
                                        onError={() => setLogoError(true)}
                                    />
                                )}
                                {logoError && (
                                    <FaMobileAlt className="w-8 h-8 text-emerald-500" />
                                )}
                            </motion.div>

                            {/* Logo Upload Button (Edit Mode) */}
                            <AnimatePresence>
                                {isEditMode && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        className="absolute -bottom-2 -right-2 flex gap-1"
                                    >
                                        <button
                                            onClick={() => logoInputRef.current?.click()}
                                            className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg hover:bg-emerald-600"
                                        >
                                            <FaCamera className="w-3 h-3" />
                                        </button>
                                        {customLogo && (
                                            <button
                                                onClick={removeLogo}
                                                className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg hover:bg-red-600"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-lg mb-1 truncate pr-8">{app.name}</h3>
                            {app.featured && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r from-emerald-500/20 to-purple-500/20 text-emerald-600 dark:text-emerald-400">
                                    <FaStar className="w-3 h-3" />
                                    Featured
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Hidden file inputs */}
                    <input ref={logoInputRef} type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    <input ref={screenshotInputRef} type="file" accept="image/*" onChange={handleScreenshotUpload} className="hidden" />

                    {/* Description */}
                    <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-2">{app.description}</p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-5">
                        {app.tech.slice(0, 4).map((tech) => (
                            <span key={tech} className="tech-chip flex items-center gap-1">
                                <BiCodeAlt className="w-3 h-3" />
                                {tech}
                            </span>
                        ))}
                        {app.tech.length > 4 && <span className="tech-chip">+{app.tech.length - 4}</span>}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setShowModal(true)}
                            className="flex-1 btn-primary text-sm py-2.5 flex items-center justify-center gap-2"
                        >
                            <HiPhotograph className="w-4 h-4" />
                            Screenshots
                        </motion.button>
                        {app.playStoreLink && (
                            <motion.a
                                href={app.playStoreLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1 }}
                                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-emerald-500/10"
                            >
                                <FaGooglePlay className="w-4 h-4 text-emerald-500" />
                            </motion.a>
                        )}
                    </div>
                </motion.div>
            </motion.div>

            {/* Screenshot Modal - Fixed Size & Alignment */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => { setShowModal(false); setIsEditMode(false); }}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25 }}
                            className="relative w-full max-w-lg bg-card rounded-2xl p-5 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl overflow-hidden bg-gradient-to-br from-emerald-500/20 to-purple-500/20 flex items-center justify-center relative">
                                        {!logoError && (
                                            <Image
                                                src={displayLogo}
                                                alt={app.name}
                                                fill
                                                className="object-cover"
                                                onError={() => setLogoError(true)}
                                            />
                                        )}
                                        {logoError && (
                                            <FaMobileAlt className="w-5 h-5 text-emerald-500" />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-base flex items-center gap-2">
                                            {app.name}
                                            <FaRocket className="w-3 h-3 text-purple-500" />
                                        </h3>
                                        <p className="text-muted-foreground text-xs">{displayScreenshots.length} screenshots</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    {/* Edit Toggle in Modal */}
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setIsEditMode(!isEditMode)}
                                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${isEditMode ? 'bg-emerald-500 text-white' : 'glass'
                                            }`}
                                    >
                                        <Edit3 className="w-4 h-4" />
                                    </motion.button>

                                    <motion.button
                                        whileHover={{ scale: 1.1, rotate: 90 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => { setShowModal(false); setIsEditMode(false); }}
                                        className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:bg-red-500/20"
                                    >
                                        <X className="w-4 h-4" />
                                    </motion.button>
                                </div>
                            </div>

                            {/* Phone Frame - Compact */}
                            <div className="flex items-center justify-center gap-3">
                                {/* Prev Button */}
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={prevScreenshot}
                                    disabled={displayScreenshots.length <= 1}
                                    className="w-10 h-10 rounded-full glass flex items-center justify-center disabled:opacity-30"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </motion.button>

                                {/* Phone Frame */}
                                <div className="relative">
                                    <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-[2rem] p-2 shadow-xl">
                                        {/* Notch */}
                                        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-10" />

                                        <div className="bg-black rounded-[1.5rem] overflow-hidden w-48 aspect-[9/19] relative">
                                            <AnimatePresence mode="wait">
                                                {displayScreenshots.length > 0 ? (
                                                    <motion.div
                                                        key={currentScreenshot}
                                                        initial={{ opacity: 0, x: 50 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        exit={{ opacity: 0, x: -50 }}
                                                        transition={{ duration: 0.3 }}
                                                        className="absolute inset-0"
                                                    >
                                                        <Image
                                                            src={displayScreenshots[currentScreenshot]}
                                                            alt={`Screenshot ${currentScreenshot + 1}`}
                                                            fill
                                                            className="object-cover"
                                                            onError={(e) => {
                                                                const target = e.target as HTMLImageElement;
                                                                target.style.opacity = '0';
                                                            }}
                                                        />
                                                        {/* Fallback */}
                                                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-purple-500/20 flex items-center justify-center -z-10">
                                                            <div className="text-center">
                                                                <FaMobileAlt className="w-8 h-8 mx-auto mb-1 text-muted-foreground" />
                                                                <p className="text-xs text-muted-foreground">Screenshot {currentScreenshot + 1}</p>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                ) : (
                                                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-purple-500/20 flex items-center justify-center">
                                                        <div className="text-center p-4">
                                                            <FaUpload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                                                            <p className="text-xs text-muted-foreground">No screenshots</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </AnimatePresence>

                                            {/* Delete button in edit mode */}
                                            <AnimatePresence>
                                                {isEditMode && customScreenshots.length > 0 && currentScreenshot < customScreenshots.length && (
                                                    <motion.button
                                                        initial={{ opacity: 0, scale: 0 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        exit={{ opacity: 0, scale: 0 }}
                                                        onClick={() => removeScreenshot(currentScreenshot)}
                                                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg z-20"
                                                    >
                                                        <Trash2 className="w-3 h-3" />
                                                    </motion.button>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </div>

                                {/* Next Button */}
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={nextScreenshot}
                                    disabled={displayScreenshots.length <= 1}
                                    className="w-10 h-10 rounded-full glass flex items-center justify-center disabled:opacity-30"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </motion.button>
                            </div>

                            {/* Dots Indicator */}
                            <div className="flex justify-center gap-1.5 mt-4">
                                {displayScreenshots.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentScreenshot(idx)}
                                        className={`h-1.5 rounded-full transition-all ${idx === currentScreenshot
                                            ? 'w-6 bg-gradient-to-r from-emerald-500 to-purple-500'
                                            : 'w-1.5 bg-muted hover:bg-muted-foreground/50'
                                            }`}
                                    />
                                ))}
                            </div>

                            {/* Add Screenshot Button (Edit Mode) */}
                            <AnimatePresence>
                                {isEditMode && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="mt-4"
                                    >
                                        <button
                                            onClick={() => screenshotInputRef.current?.click()}
                                            className="w-full py-2.5 rounded-xl border-2 border-dashed border-emerald-500/50 text-emerald-500 flex items-center justify-center gap-2 hover:bg-emerald-500/10 transition-colors"
                                        >
                                            <Plus className="w-4 h-4" />
                                            Add Screenshot
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                                {app.tech.slice(0, 5).map((tech) => (
                                    <span key={tech} className="px-2 py-1 rounded-full text-xs bg-muted text-muted-foreground">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
