'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Globe, Filter, LayoutGrid, Sparkles } from 'lucide-react';
import { mobileApps, websites } from '@/data/projects';
import MobileAppCard from '@/components/MobileAppCard';
import WebsiteCard from '@/components/WebsiteCard';
import { useSearchParams } from 'next/navigation';

const filters = [
    { id: 'all', label: 'All Projects', icon: LayoutGrid },
    { id: 'mobile', label: 'Mobile Apps', icon: Smartphone },
    { id: 'website', label: 'Websites', icon: Globe },
    { id: 'featured', label: 'Featured', icon: Sparkles },
    { id: 'admin', label: 'Admin Panels', icon: Filter },
];

function ProjectsContent() {
    const searchParams = useSearchParams();
    const initialFilter = searchParams.get('filter') || 'all';
    const [activeFilter, setActiveFilter] = useState(initialFilter);

    useEffect(() => {
        const filter = searchParams.get('filter');
        if (filter) {
            setActiveFilter(filter);
        }
    }, [searchParams]);

    const getFilteredProjects = () => {
        switch (activeFilter) {
            case 'mobile':
                return { mobile: mobileApps, websites: [] };
            case 'website':
                return { mobile: [], websites: websites };
            case 'featured':
                return {
                    mobile: mobileApps.filter(app => app.featured),
                    websites: websites.filter(site => site.featured)
                };
            case 'admin':
                return {
                    mobile: [],
                    websites: websites.filter(site => site.hasAdminPanel)
                };
            default:
                return { mobile: mobileApps, websites: websites };
        }
    };

    const filteredProjects = getFilteredProjects();
    const totalProjects = filteredProjects.mobile.length + filteredProjects.websites.length;

    return (
        <div className="min-h-screen pt-24">
            {/* Hero Section */}
            <section className="py-16 relative overflow-hidden">
                <div className="absolute inset-0 animated-gradient opacity-50" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

                <div className="container-custom relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            My{' '}
                            <span className="gradient-text">Projects</span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
                            A showcase of mobile applications and websites I've built for clients.
                            Each project represents real solutions solving real problems.
                        </p>

                        {/* Filter Tabs */}
                        <div className="flex flex-wrap justify-center gap-3">
                            {filters.map((filter) => (
                                <motion.button
                                    key={filter.id}
                                    onClick={() => setActiveFilter(filter.id)}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`filter-tab inline-flex items-center gap-2 ${activeFilter === filter.id ? 'active' : ''
                                        }`}
                                >
                                    <filter.icon className="w-4 h-4" />
                                    {filter.label}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Projects Count */}
            <div className="container-custom mb-8">
                <motion.p
                    key={totalProjects}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-muted-foreground text-center"
                >
                    Showing <span className="font-semibold text-foreground">{totalProjects}</span> project{totalProjects !== 1 ? 's' : ''}
                </motion.p>
            </div>

            {/* Mobile Apps Section */}
            <AnimatePresence mode="wait">
                {filteredProjects.mobile.length > 0 && (
                    <motion.section
                        key="mobile-apps"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="py-12"
                    >
                        <div className="container-custom">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center">
                                    <Smartphone className="w-5 h-5 text-emerald-500" />
                                </div>
                                <h2 className="text-2xl font-bold">Mobile Applications</h2>
                                <span className="text-muted-foreground">({filteredProjects.mobile.length})</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                                {filteredProjects.mobile.map((app, index) => (
                                    <motion.div
                                        key={app.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                    >
                                        <MobileAppCard app={app} index={index} />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                )}
            </AnimatePresence>

            {/* Websites Section */}
            <AnimatePresence mode="wait">
                {filteredProjects.websites.length > 0 && (
                    <motion.section
                        key="websites"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="py-12 bg-gradient-to-b from-transparent via-muted/30 to-transparent"
                    >
                        <div className="container-custom">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center">
                                    <Globe className="w-5 h-5 text-purple-500" />
                                </div>
                                <h2 className="text-2xl font-bold">Websites & Web Applications</h2>
                                <span className="text-muted-foreground">({filteredProjects.websites.length})</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                                {filteredProjects.websites.map((website, index) => (
                                    <motion.div
                                        key={website.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                    >
                                        <WebsiteCard website={website} index={index} />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                )}
            </AnimatePresence>

            {/* Empty State */}
            {totalProjects === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="container-custom py-20 text-center"
                >
                    <div className="glass rounded-3xl p-12 max-w-md mx-auto">
                        <Filter className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-xl font-bold mb-2">No projects found</h3>
                        <p className="text-muted-foreground">
                            Try selecting a different filter to see more projects.
                        </p>
                    </div>
                </motion.div>
            )}

            {/* Bottom CTA */}
            <section className="py-16">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass rounded-3xl p-8 md:p-12 text-center"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">
                            Like What You See?
                        </h3>
                        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                            These are just a few examples of what I can build. Let's discuss your project
                            and create something amazing together.
                        </p>
                        <motion.a
                            href="/contact"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="btn-primary inline-flex text-base px-8 py-4"
                        >
                            <Sparkles className="w-5 h-5" />
                            Start Your Project
                        </motion.a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

// Loading fallback for Suspense
function ProjectsLoading() {
    return (
        <div className="min-h-screen pt-24 flex items-center justify-center">
            <div className="text-center">
                <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground">Loading projects...</p>
            </div>
        </div>
    );
}

export default function ProjectsPage() {
    return (
        <Suspense fallback={<ProjectsLoading />}>
            <ProjectsContent />
        </Suspense>
    );
}
