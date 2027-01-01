import './About.scss'
import { motion } from 'framer-motion'
import React, { useEffect, useState } from 'react'
import SEO from '../../components/SEO'
import { seoConfig } from '../../seoConfig'
import { Helmet } from 'react-helmet-async'
import { Button } from '../../components/Button'

const About = () => {
    // Framer Motion Variables
    const fadeUpVariants = {
        initial: { opacity: 0, y: 200 }, // Start slightly below and invisible
        animate: { opacity: 1, y: 0 }, // Fade in and move to original position
        exit: { opacity: 0, y: -20 }, // Fade out and move slightly above
    }

    // Framer Motion Variables for Carousel Animation
    const carouselVariants = {
        initial: {
            opacity: 0,
            y: -50, // Start 50px down
        },
        animate: {
            opacity: 1,
            y: 0, // Move to original position
        },
        exit: {
            y: 50, // Move up 50px when exiting
        },
        transition: {
            type: 'spring',
            duration: 0.8,
            bounce: 0.6,
            stiffness: 100,
        },
    }

    // Avatar image URL
    const avatarUrl = 'https://sebastiangonzalez.design/images/about/avatar.png'

    // Array of texts to cycle through
    const texts = [
        "I'm trying to get good at tennis.",
        'I like to think in systems.',
        'I like to turn ideas into code.',
        'I like to illustrate.',
    ]

    const [currentIndex, setCurrentIndex] = useState(0)

    // Change the text index at a set interval
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length)
        }, 3000) // Change text every 3 seconds

        return () => clearInterval(interval) // Cleanup on component unmount
    }, [texts.length])

    return (
        <>
            <SEO
                title={seoConfig.about.title}
                description={seoConfig.about.description}
                url={seoConfig.about.url}
                robots={seoConfig.about.robots}
                structuredData={seoConfig.about.structuredData}
            />

            {/* Preload avatar for slightly faster LCP and set decode async */}
            <Helmet>
                <link rel="preload" as="image" href={avatarUrl} />
            </Helmet>

            <main className="container-about">
                {/* (summary removed; content appears in contact block below) */}

                <section
                    className="hero-about"
                    aria-labelledby="about-hero-heading"
                >
                    <article className="hero-about__hero-container">
                        <motion.div
                            className="hero-about__text"
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            variants={fadeUpVariants}
                            transition={{
                                type: 'spring',
                                stiffness: 45,
                            }}
                        >
                            {/* Primary page heading (only one H1 on the page) */}
                            <motion.h1
                                id="about-hero-heading"
                                className="display__200--bold section-hero__heading"
                            >
                                Hi! I'm Sebastian
                            </motion.h1>

                            {/* Carousel Text Animation uses H2 to preserve hierarchy */}
                            <motion.div className="hero-about__text-carousel">
                                <motion.h2
                                    className="display__100--bold"
                                    key={currentIndex} // Ensure re-render on text change
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    variants={carouselVariants}
                                    transition={carouselVariants.transition}
                                >
                                    {texts[currentIndex]}
                                </motion.h2>
                            </motion.div>
                        </motion.div>
                    </article>

                    <article className="hero-about__description">
                        <motion.figure
                            className="hero-about__img-container"
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            variants={fadeUpVariants}
                            transition={{
                                delay: 0.1,
                                type: 'spring',
                                stiffness: 45,
                            }}
                        >
                            <img
                                className="hero-about__img-container__img"
                                src={avatarUrl}
                                alt="Sebastian González's avatar"
                                width={320}
                                height={320}
                                loading="eager"
                                decoding="async"
                            />
                        </motion.figure>
                        <motion.p
                            className="paragraph__100--medium profile__paragraph"
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            variants={fadeUpVariants}
                            transition={{
                                delay: 0.2,
                                type: 'spring',
                                stiffness: 45,
                            }}
                        >
                            I'm Sebastian González, a Senior Design Systems Designer
                            focused on product UI, component architecture and the
                            space between design and code.                             With 7+ years of total professional design experience
                            since 2019,
                            I've worked
                            across digital products and with global brands,
                            building my experience in visual design, scalable
                            systems and frontend collaboration.
                        </motion.p>
                        <motion.p
                            className="paragraph__100--medium profile__paragraph"
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            variants={fadeUpVariants}
                            transition={{
                                delay: 0.3,
                                type: 'spring',
                                stiffness: 45,
                            }}
                        >
                            I'm especially interested in how systems can make
                            interfaces more consistent, accessible and easier to
                            build. Outside of client work, I like exploring
                            these ideas through personal projects where I can
                            design, build and experiment with code.
                        </motion.p>
                    </article>
                </section>

                {/* Contact-style full width section similar to Work contact */}
                <div className="profile">
                    <section className="section-contact about-contact-section">
                        <div className="contact-container">
                            <div className="contact-container__heading">
                                <div className="section-portfolio__heading-container">
                                    <h2 className="heading__100--bold section-portfolio__heading">
                                        Want to collaborate?
                                        <span className="section-portfolio__heading-decoration"></span>
                                    </h2>
                                </div>
                                <p className="paragraph__100--regular contact-container__paragraph">
                                    I’m interested in working on products where
                                    design, systems and technology come
                                    together. If you’re building something in
                                    that space, I’d love to hear about it.
                                </p>
                            </div>

                            <div className="section-portfolio__divider"></div>

                            <div className="contact-container__btns">
                                <a
                                    href={`mailto:info@sebastiangonzalez.design`}
                                    className="email"
                                    style={{ width: '100%' }}
                                >
                                    <Button
                                        className="contact-container__email-btn"
                                        type="button"
                                        buttonStyle="btn--secondary"
                                        buttonSize="btn--lg"
                                    >
                                        Get in touch.
                                    </Button>
                                </a>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </>
    )
}

export default About
