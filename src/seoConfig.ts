// Central SEO config for all main and project pages
export const seoConfig = {
    home: {
        title: 'Sebastian González | Senior Design Systems Designer',
        description:
            'Senior Design Systems Designer specializing in product UI, component architecture, design tokens, accessibility and design-to-code collaboration. Based in Bogotá, Colombia.',
        url: 'https://sebastiangonzalez.design/',
        robots: 'index, follow',
        structuredData: {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'Person',
                    name: 'Sebastian González',
                    jobTitle: 'Senior Design Systems Designer',
                    description:
                        'Senior Design Systems Designer specializing in product UI, component architecture, design tokens, accessibility and design-to-code collaboration',
                    url: 'https://sebastiangonzalez.design/',
                    sameAs: [
                        'https://github.com/sebastiangonzalezdesign',
                        'https://www.linkedin.com/in/sebastiangonzalezdesign/',
                    ],
                    worksFor: {
                        '@type': 'Organization',
                        name: 'Sebastian González Design',
                    },
                    knowsAbout: [
                        'Design Systems',
                        'UI Design',
                        'Component Architecture',
                        'React',
                        'TypeScript',
                        'Accessibility',
                    ],
                    address: {
                        '@type': 'Place',
                        addressLocality: 'Bogotá',
                        addressCountry: 'Colombia',
                    },
                },
                {
                    '@type': 'WebSite',
                    name: 'Sebastian González | Senior Design Systems Designer',
                    url: 'https://sebastiangonzalez.design/',
                    description:
                        'Portfolio and case studies by Sebastian González: enterprise Design Systems, product UI, component architecture, design tokens and design-to-code collaboration.',
                    publisher: {
                        '@type': 'Organization',
                        name: 'Sebastian González Design',
                    },
                },
            ],
        },
    },
    about: {
        title: 'About: Sebastian González | Senior Design Systems Designer',
        description:
            'Senior Design Systems Designer with 7+ years of experience across product UI, component architecture, design tokens, accessibility and design-to-development collaboration.',
        url: 'https://sebastiangonzalez.design/about',
        robots: 'index, follow',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Sebastian González',
            jobTitle: 'Senior Design Systems Designer',
            description:
                'Senior Design Systems Designer with 7+ years of experience across product UI, component architecture, design tokens, accessibility and design-to-development collaboration.',
            url: 'https://sebastiangonzalez.design/about',
            sameAs: [
                'https://github.com/sebastiangonzalezdesign',
                'https://www.linkedin.com/in/sebastiangonzalezdesign/',
            ],
        },
    },
    cv: {
        title: 'CV: Sebastian González | Senior Design Systems Designer',
        description:
            'Senior Design Systems Designer with 7+ years of experience across product UI, component architecture, design tokens, accessibility and design-to-code workflows.',
        url: 'https://sebastiangonzalez.design/cv',
        robots: 'index, follow',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Sebastian González',
            jobTitle: 'Senior Design Systems Designer',
            description:
                'Senior Design Systems Designer with 7+ years of experience across product UI, component architecture, design tokens, accessibility and design-to-code workflows.',
            url: 'https://sebastiangonzalez.design/cv',
            sameAs: [
                'https://github.com/sebastiangonzalezdesign',
                'https://www.linkedin.com/in/sebastiangonzalezdesign/',
            ],
        },
    },
    projects: {
        title: 'Projects – Sebastian González',
        description:
            'Explore UI design and front-end projects by Sebastian González. From scalable systems to creative visuals, see how design meets code.',
        url: 'https://sebastiangonzalez.design/projects',
        robots: 'index, follow',
        structuredData: undefined,
    },
    // Project pages with better descriptions
    aleph: {
        title: 'Aleph: Enterprise Design System for Geospatial Interfaces',
        description:
            'Design System for enterprise geospatial platform. Building scalable components, design foundations, design tokens, and interfaces for complex data visualization.',
        url: 'https://sebastiangonzalez.design/projects/aleph',
        robots: 'index, follow',
        image: 'https://sebastiangonzalez.design/images/projects/aleph/project.png',
        type: 'article',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: 'Aleph Design System',
            url: 'https://sebastiangonzalez.design/projects/aleph',
            description:
                'Design System for enterprise geospatial platform with scalable components, design foundations, and design tokens.',
            author: {
                '@type': 'Person',
                name: 'Sebastian González',
                url: 'https://sebastiangonzalez.design/',
            },
            provider: {
                '@type': 'Organization',
                name: 'Sebastian González Design',
            },
        },
    },
    avexpert: {
        title: 'AV Expert Mobile App – Sebastian González',
        description:
            'Mobile app design for AV promoters. Dark UI with gold accents, component library, and enhanced product search for customer engagement.',
        url: 'https://sebastiangonzalez.design/projects/avexpert',
        robots: 'index, follow',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'MobileApplication',
            name: 'AV Expert',
            url: 'https://sebastiangonzalez.design/projects/avexpert',
            description:
                'Mobile app design for AV promoters featuring a dark theme with gold accents, a component library and improved product search for customer engagement.',
            author: {
                '@type': 'Person',
                name: 'Sebastian González',
                url: 'https://sebastiangonzalez.design/',
            },
            provider: {
                '@type': 'Organization',
                name: 'Sebastian González Design',
            },
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'iOS, Android',
            image: 'https://sebastiangonzalez.design/assets/avexpert/cover.png',
        },
    },
    essilor: {
        title: 'Essilor Mobile App – Sebastian González',
        description:
            'Mobile application design for Essilor optical business partners. Interface design focused on commercial process and brand consistency.',
        url: 'https://sebastiangonzalez.design/projects/essilor',
        robots: 'index, follow',
        image: 'https://sebastiangonzalez.design/images/projects/essilor/project.png',
        type: 'article',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'MobileApplication',
            name: 'Essilor Mobile App',
            url: 'https://sebastiangonzalez.design/projects/essilor',
            description:
                'Mobile application for Essilor business partners focused on commercial workflows and consistent brand experience.',
            author: {
                '@type': 'Person',
                name: 'Sebastian González',
                url: 'https://sebastiangonzalez.design/',
            },
            provider: {
                '@type': 'Organization',
                name: 'Sebastian González Design',
            },
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'iOS, Android',
            image: 'https://sebastiangonzalez.design/images/projects/essilor/project.png',
        },
    },
    landing: {
        title: 'Samsung S21 Landing Page – Sebastian González',
        description:
            'Landing page design for Samsung S21 contest. Web interface with Lottie animations and brand-consistent visual design.',
        url: 'https://sebastiangonzalez.design/projects/landing',
        robots: 'index, follow',
        image: 'https://sebastiangonzalez.design/images/projects/landing/project.png',
        type: 'article',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Samsung S21 Landing Page',
            url: 'https://sebastiangonzalez.design/projects/landing',
            description:
                'Interactive landing page showcasing Samsung S21 visuals with Lottie animations and progressive UX.',
            author: {
                '@type': 'Person',
                name: 'Sebastian González',
                url: 'https://sebastiangonzalez.design/',
            },
            provider: {
                '@type': 'Organization',
                name: 'Sebastian González Design',
            },
            applicationCategory: 'WebApplication',
            operatingSystem: 'Web',
            image: 'https://sebastiangonzalez.design/images/projects/landing/project.png',
        },
    },
    solvefortomorrow: {
        title: 'Solve For Tomorrow Contest – Sebastian González',
        description:
            'Samsung Solve For Tomorrow contest platform design. Interactive web interface with Lottie animations for student and teacher project submissions.',
        url: 'https://sebastiangonzalez.design/projects/solvefortomorrow',
        robots: 'index, follow',
        image: 'https://sebastiangonzalez.design/images/projects/solvefortomorrow/project.png',
        type: 'article',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Solve For Tomorrow Platform',
            url: 'https://sebastiangonzalez.design/projects/solvefortomorrow',
            description:
                'Contest platform for students and teachers with interactive submissions and community features.',
            author: {
                '@type': 'Person',
                name: 'Sebastian González',
                url: 'https://sebastiangonzalez.design/',
            },
            provider: {
                '@type': 'Organization',
                name: 'Sebastian González Design',
            },
            applicationCategory: 'EducationApplication',
            operatingSystem: 'Web',
            image: 'https://sebastiangonzalez.design/images/projects/solvefortomorrow/project.png',
        },
    },
    startoken: {
        title: 'Startoken — Design Token Management Platform',
        description:
            'An independent design token platform for naming, processing, Figma Variables integration, alias resolution, libraries, preview and CSS, SCSS or JSON output.',
        url: 'https://sebastiangonzalez.design/projects/startoken',
        robots: 'index, follow',
        image: 'https://sebastiangonzalez.design/images/projects/startoken/project-startoken.webp',
        type: 'article',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: 'Startoken — Design Token Management Platform',
            url: 'https://sebastiangonzalez.design/projects/startoken',
            description:
                'Independent design token platform for naming, processing, Figma Variables integration, alias resolution, libraries, preview and development-oriented outputs.',
            author: {
                '@type': 'Person',
                name: 'Sebastian González',
                url: 'https://sebastiangonzalez.design/',
            },
            provider: {
                '@type': 'Organization',
                name: 'Sebastian González Design',
            },
        },
    },
    // MUIK Motion UI Kit landing page
    motionUIKit: {
        title: 'Motion UI Kit – Free React Animation Library by Sebastian González',
        description:
            'A free + pro-ready library of polished UI micro-interactions for React & Framer Motion. Dark mode first, copy-paste components, and smooth 60fps animations.',
        url: 'https://sebastiangonzalez.design/motion-ui-kit',
        robots: 'index, follow',
        image: 'https://sebastiangonzalez.design/images/projects/motion-ui-kit/cover.png',
        type: 'website',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: 'Motion UI Kit (landing)',
            url: 'https://motion.sebastiangonzalez.design/',
            description:
                'Landing and lead capture for Motion UI Kit. Live demo and interactive examples are hosted at motion.sebastiangonzalez.design.',
            creator: {
                '@type': 'Person',
                name: 'Sebastian González',
                url: 'https://sebastiangonzalez.design/',
            },
            isPartOf: {
                '@type': 'WebSite',
                name: 'Sebastian González Portfolio',
                url: 'https://sebastiangonzalez.design/',
            },
            sameAs: ['https://motion.sebastiangonzalez.design/'],
        },
    },
    affirmProject: {
        title: 'Affirm: Design Systems & Engineering',
        description:
            'Senior Design Systems Designer contributions across component architecture, interaction patterns, design tooling, documentation governance, and design-to-code collaboration.',
        url: 'https://sebastiangonzalez.design/projects/affirm',
        robots: 'index, follow',
        type: 'article',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: 'Affirm: Design Systems & Engineering',
            url: 'https://sebastiangonzalez.design/projects/affirm',
            description:
                'A design systems case study covering reusable components, cross-platform interaction patterns, documentation, design tooling, and engineering collaboration.',
            author: {
                '@type': 'Person',
                name: 'Sebastian González',
                url: 'https://sebastiangonzalez.design/',
            },
            provider: {
                '@type': 'Organization',
                name: 'Sebastian González Design',
            },
        },
    },
    // MUIK Project case study (different from landing page)
    muikProject: {
        title: 'MUIK: React Components & Design Engineering',
        description:
            'An independent React component library exploring design tokens, component architecture, accessibility, motion, Storybook, and engineering validation.',
        url: 'https://sebastiangonzalez.design/projects/MUIK',
        robots: 'index, follow',
        image: 'https://sebastiangonzalez.design/images/projects/MUIK/hero-image-MUIK.webp',
        type: 'article',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Motion UI Kit',
            url: 'https://sebastiangonzalez.design/projects/MUIK',
            description:
                'Independent React component library combining design-system foundations, accessible interaction, motion, Storybook documentation, and automated validation.',
            author: {
                '@type': 'Person',
                name: 'Sebastian González',
                url: 'https://sebastiangonzalez.design/',
            },
            provider: {
                '@type': 'Organization',
                name: 'Sebastian González Design',
            },
            applicationCategory: 'DeveloperTool',
            operatingSystem: 'Web',
            image: 'https://sebastiangonzalez.design/images/projects/MUIK/hero-image-MUIK.webp',
            sameAs: [
                'https://motion.sebastiangonzalez.design/',
                'https://github.com/sebastiangonzalezdesign/ui-motion-kit',
            ],
        },
    },
    // Example for a protected/private page
    hub: {
        title: 'Hub: Design System Audit & Migration Project',
        description:
            'Design System audit and migration project. Foundations, token architecture, component consolidation, and cross-platform consistency.',
        url: 'https://sebastiangonzalez.design/projects/hub',
        robots: 'noindex, nofollow',
        structuredData: undefined,
    },
}
