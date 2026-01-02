export interface MobileApp {
    id: string;
    type: 'mobile';
    name: string;
    logo: string;
    description: string;
    tech: string[];
    screenshots: string[];
    playStoreLink?: string;
    featured?: boolean;
}

export interface Website {
    id: string;
    type: 'website';
    name: string;
    description: string;
    tech: string[];
    liveUrl: string;
    previewImage?: string;
    featured?: boolean;
    hasAdminPanel?: boolean;
}

export type Project = MobileApp | Website;

export const mobileApps: MobileApp[] = [
    {
        id: "aat-ride",
        type: "mobile",
        name: "Ride Booking App",
        logo: "/apps/aat/logo.png",
        description: "Uber/Ola-like ride booking app with user & vendor modules, live tracking, and payment integration",
        tech: ["React Native", "Node.js", "MongoDB", "Razorpay", "Socket.io"],
        screenshots: [
            "/apps/aat/1.png",
            "/apps/aat/2.png",
            "/apps/aat/3.png",
            "/apps/aat/4.png",
            "/apps/aat/5.png"
        ],
        playStoreLink: "https://play.google.com/store/apps",
        featured: true
    },
    {
        id: "aat-vendor",
        type: "mobile",
        name: "Vendor App",
        logo: "/apps/aat/vendor-logo.png",
        description: "Driver/Vendor companion app for Vendor platform with ride management and earnings tracking",
        tech: ["React Native", "Expo", "Node.js", "MongoDB"],
        screenshots: [
            "/apps/aat/vendor-1.png",
            "/apps/aat/vendor-2.png",
            "/apps/aat/vendor-3.png"
        ],
        featured: true
    },
    {
        id: "delivery-app",
        type: "mobile",
        name: "Delivery App",
        logo: "/apps/delivery/logo.png",
        description: "Complete food ordering solution with restaurant discovery, order tracking, and payment gateway",
        tech: ["React Native", "Firebase", "Node.js", "Stripe"],
        screenshots: [
            "/apps/delivery/1.png",
            "/apps/delivery/2.png",
            "/apps/delivery/3.png"
        ]
    },
    {
        id: "ecommerce-app",
        type: "mobile",
        name: "E-Commerce Mobile App",
        logo: "/apps/ecommerce/logo.png",
        description: "Full-featured shopping app with cart, wishlist, order tracking, and secure payments",
        tech: ["React Native", "Redux", "Node.js", "MongoDB", "Razorpay"],
        screenshots: [
            "/apps/ecommerce/1.png",
            "/apps/ecommerce/2.png",
            "/apps/ecommerce/3.png"
        ]
    }
];

export const websites: Website[] = [
    {
        id: "alpastrology",
        type: "website",
        name: "ALP Astrology",
        description: "Professional astrology consultation platform with booking system and content management",
        tech: ["React", "Node.js", "MongoDB", "Express"],
        liveUrl: "https://alpastrology.org/",
        featured: true
    },
    {
        id: "alp-jobs-1",
        type: "website",
        name: "ALP Jobs Portal",
        description: "Job portal with advanced search, application tracking, and employer dashboard",
        tech: ["React", "Node.js", "MongoDB"],
        liveUrl: "https://alp.1crorebahrainjobs.com/",
        hasAdminPanel: true
    },
    {
        id: "alp-jobs-2",
        type: "website",
        name: "ALP Jobs Platform V2",
        description: "Enhanced job listing platform with improved UX and admin management features",
        tech: ["Next.js", "Node.js", "MongoDB"],
        liveUrl: "https://alp1.1crorebahrainjobs.com/",
        hasAdminPanel: true
    },
    {
        id: "aqauditing",
        type: "website",
        name: "AQ Auditing",
        description: "Professional auditing services website with service catalog and client portal",
        tech: ["React", "Tailwind CSS", "Node.js"],
        liveUrl: "https://aqauditing.com/",
        featured: true
    },
    {
        id: "alqimahbuilders",
        type: "website",
        name: "Al Qimah Builders",
        description: "Construction company website with project showcase and inquiry management",
        tech: ["React", "Node.js", "MongoDB"],
        liveUrl: "https://alqimahbuilders.1crorebahrainjobs.com/"
    },
    {
        id: "cleanairindia",
        type: "website",
        name: "Clean Air India",
        description: "Environmental awareness platform with blog management and admin panel",
        tech: ["React", "Node.js", "MongoDB", "Express"],
        liveUrl: "https://cleanairindia.com/",
        featured: true,
        hasAdminPanel: true
    }
];

export const allProjects: Project[] = [...mobileApps, ...websites];

export const skills = [
    { name: "React.js", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "React Native", category: "Mobile" },
    { name: "Expo", category: "Mobile" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "MongoDB", category: "Database" },
    { name: "Razorpay", category: "Payments" },
    { name: "Stripe", category: "Payments" },
    { name: "Firebase", category: "Backend" },
    { name: "REST APIs", category: "Backend" },
    { name: "Socket.io", category: "Realtime" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Git", category: "Tools" },
    { name: "Google Play Console", category: "Publishing" }
];

export const experiences = [
    {
        title: "Uber/Ola-like Ride Booking Platform",
        description: "Complete ride booking solution with user app, vendor app, and admin panel",
        highlights: ["Real-time tracking", "Payment integration", "Multi-vendor support"]
    },
    {
        title: "E-Commerce Mobile Applications",
        description: "Full-stack mobile commerce solutions with inventory management",
        highlights: ["Cart & Wishlist", "Order tracking", "Secure payments"]
    },
    {
        title: "Business Websites & Landing Pages",
        description: "SEO-optimized websites with admin panels for content management",
        highlights: ["Admin panels", "Blog systems", "Lead generation"]
    },
    {
        title: "Payment Gateway Integrations",
        description: "Secure payment implementations across web and mobile platforms",
        highlights: ["Razorpay", "Stripe", "UPI payments"]
    }
];
