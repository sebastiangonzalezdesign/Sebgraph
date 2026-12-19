import './CV.scss'
import Profile from '../../img/profile-icon.svg'
import Experience from '../../img/experience-icon.svg'
import Education from '../../img/education-icon.svg'
import Languages from '../../img/languages-icon.svg'
import Hobbies from '../../img/hobbies-icon.svg'
import Soccer from '../../img/soccer.svg'
import Ride from '../../img/ride-bike.svg'
import Paint from '../../img/paint.svg'
import Cook from '../../img/cook.svg'
import Skills from '../../img/skills-icon.svg'
import { motion } from 'framer-motion'
import '../../styles/ConfigStyles/utilities/_index.scss'
import { Button } from '../../components/Button'
import Chip from '../../components/Chip'
import SEO from '../../components/SEO'
import { seoConfig } from '../../seoConfig'
import { trackEvent } from '../../services/analytics'
import { useEffect } from 'react'

const CV = () => {
    // Scroll-to-end tracking
    useEffect(() => {
        let hasTracked = false
        const handleScroll = () => {
            if (hasTracked) return
            const scrollPosition = window.innerHeight + window.scrollY
            const threshold = 100 // px from bottom
            if (scrollPosition >= document.body.offsetHeight - threshold) {
                trackEvent({
                    action: 'Reached End of CV',
                    category: 'Scroll',
                    label: 'CVPage',
                })
                hasTracked = true
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])
    // Framer Motion Variables
    const fadeUpVariants = {
        initial: { opacity: 0, y: 100 }, // Start slightly below and invisible
        animate: { opacity: 1, y: 0 }, // Fade in and move to original position
        exit: { opacity: 0, y: -20 }, // Fade out and move slightly above
    }

    return (
        <>
            <SEO {...seoConfig.cv} />
            <main className="container-cv">
                {/* Page-level H1 for accessibility (visually hidden) */}
                <h1 className="sr-only">
                    Curriculum Vitae: Sebastian González
                </h1>
                <motion.section
                    className="profile-cv"
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={fadeUpVariants}
                    transition={{
                        type: 'spring',
                        stiffness: 45,
                    }}
                >
                    <img
                        className="icon"
                        src={Profile}
                        alt="Profile icon"
                        loading="eager"
                    />
                    <article className="profile-cv__text-box">
                        <h2 className="heading__100--bold subtitle">Profile</h2>
                        {/* Short summary before profile for quick readability */}
                        <p className="paragraph__100--medium cv-summary">
                            Product and Design Systems Designer with 7+ years
                            of experience shaping digital product interfaces,
                            shared UI foundations and component libraries across
                            web and mobile. I combine visual and interaction
                            design with systems thinking, accessibility and
                            engineering collaboration, supported by independent
                            React and TypeScript projects that explore
                            design-to-code workflows and design tooling.
                        </p>

                        {/* Crosslink to portfolio */}
                        <div
                            className="profile-cv__actions"
                            style={{ marginTop: '1rem' }}
                        >
                            <a
                                href="/projects"
                                onClick={() =>
                                    trackEvent({
                                        action: 'Open Projects from CV',
                                        category: 'Navigation',
                                        label: 'CVPage',
                                    })
                                }
                            >
                                <Button
                                    type="button"
                                    buttonStyle="btn--secondary"
                                    buttonSize="btn--md"
                                >
                                    View projects
                                </Button>
                            </a>
                        </div>
                    </article>
                </motion.section>

                <motion.section
                    className="featured-project-cv"
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={fadeUpVariants}
                    transition={{
                        delay: 0.02,
                        type: 'spring',
                        stiffness: 45,
                    }}
                >
                    <article className="featured-project-cv__text-box">
                        <span className="heading__200--bold featured-project-cv__label">
                            Selected Project
                        </span>
                        <h3 className="heading__300--bold featured-project-cv__title">
                            Startoken: Design Token Pipeline System
                        </h3>
                        <p className="paragraph__100--medium featured-project-cv__description">
                            TypeScript-based design token tool exploring naming
                            conventions, normalization, alias resolution and
                            validation. The published Figma plugin supports
                            design-token workflows and consistency between design
                            and implementation.
                        </p>
                        <a
                            href="/projects/startoken"
                            onClick={() =>
                                trackEvent({
                                    action: 'View Featured Project from CV',
                                    category: 'Navigation',
                                    label: 'CVPage',
                                })
                            }
                        >
                            <Button
                                type="button"
                                buttonStyle="btn--secondary"
                                buttonSize="btn--md"
                            >
                                View full project
                            </Button>
                        </a>
                    </article>
                </motion.section>

                <motion.section
                    className="experience-cv"
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={fadeUpVariants}
                    transition={{
                        delay: 0.03,
                        type: 'spring',
                        stiffness: 45,
                    }}
                >
                    <img
                        className="icon"
                        src={Experience}
                        alt="Experience icon"
                        loading="lazy"
                    />
                    <article className="experience-cv__text-box">
                        <h2 className="heading__100--bold subtitle">
                            Experience
                        </h2>
                        <div className="experience-cv__experience-container">
                            <div className="experience-cv__head-container">
                                <h3 className="heading__300--bold">
                                    Sr Design System Designer
                                </h3>
                                <span className="paragraph__300--medium">
                                    BlueCloud (Client: Affirm) | Bogotá | December
                                    2025 - December 2026
                                </span>
                            </div>

                            <ul className="experience-cv__items paragraph">
                                <li className="paragraph__100--regular experience-cv__item">
                                    Contributed to the evolution of a
                                    cross-platform Design System, supporting
                                    foundation updates, motion-token structure,
                                    and migration to an updated color palette.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Helped evolve complex components, including
                                    Row, contributing scalable variant strategies,
                                    new layout patterns, and deprecation of legacy
                                    variants.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Supported consolidation of documentation from
                                    Notion into Supernova, collaborating with
                                    developers on information architecture,
                                    component specifications, token references,
                                    and visual QA.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Collaborated with engineering to validate
                                    component implementations through GitHub pull
                                    request reviews, code inspection, and iOS and
                                    Android simulator checks.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Extended an internal Figma plugin using JavaScript,
                                    HTML, CSS, and Node.js for automated logo
                                    population. Contributed changes through a Git
                                    branching and peer-review workflow that were
                                    approved and merged by the plugin owner.
                                </li>
                            </ul>
                        </div>

                        <div className="experience-cv__experience-container">
                            <div className="experience-cv__head-container">
                                <h3 className="heading__300--bold">
                                    Sr Visual | UI Designer | Design System
                                    Designer
                                </h3>
                                <span className="paragraph__300--medium">
                                    Globant | Bogotá | September 2021 - December
                                    2025
                                </span>
                            </div>

                            <ul className="experience-cv__items paragraph">
                                <li className="paragraph__100--regular experience-cv__item">
                                    Established design foundations and shared
                                    component libraries for mobile and web
                                    experiences, addressing platform
                                    inconsistencies.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Proposed a new Design System library structure
                                    and phased migration strategy for the Carnival
                                    project, coordinating design migration with
                                    engineering's codebase restructuring.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Designed and refined digital product interfaces
                                    across domains, combining visual craft,
                                    interaction design, and reusable UI patterns.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Collaborated with frontend engineers to define
                                    and document design components, improving
                                    alignment with implementation.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Translated product and brand requirements into
                                    cohesive visual guidelines and scalable
                                    interface patterns.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Integrated accessibility considerations
                                    throughout product design stages.
                                </li>
                            </ul>
                        </div>

                        <div className="experience-cv__experience-container">
                            <div className="experience-cv__head-container">
                                <h3 className="heading__300--bold">
                                    UI Designer
                                </h3>
                                <span className="paragraph__300--medium">
                                    Cheil World Wide / Bogotá / July 2019 -
                                    September 2021
                                </span>
                            </div>

                            <ul className="experience-cv__items paragraph">
                                <li className="paragraph__100--regular experience-cv__item">
                                    Designed and prototyped a mobile reference
                                    tool that replaced a manual printed-card
                                    process, improving feature discovery for
                                    Samsung workers.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Produced high-fidelity wireframes and
                                    interactive prototypes for Samsung landing
                                    products.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Developed, managed and maintained design kits
                                    and small systems for digital products.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Coordinated with UX teams to translate
                                    research insights into product interfaces and
                                    component patterns.
                                </li>
                                <li className="paragraph__100--regular experience-cv__item">
                                    Established an efficient communication
                                    process with the development team to support
                                    consistent component and interface
                                    implementation.
                                </li>
                            </ul>
                        </div>
                    </article>
                </motion.section>

                <motion.section
                    className="education-cv"
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={fadeUpVariants}
                    transition={{
                        delay: 0.05,
                        type: 'spring',
                        stiffness: 45,
                    }}
                >
                    <img
                        className="icon"
                        src={Education}
                        alt="Education icon"
                        loading="lazy"
                    />
                    <article className="education-cv__text-box">
                        <h2 className="heading__100--bold subtitle">
                            Education
                        </h2>
                        <div className="education-cv__course">
                            <h3 className="heading__300--bold education-cv__course-name">
                                Meta Front-End Developer
                            </h3>
                            <p className="paragraph__200--medium education-cv__university course-description">
                                Front-end development fundamentals covering
                                HTML, CSS, JavaScript, React, accessibility and
                                responsive design.
                            </p>
                            <p className="heading__400--regular education-cv__university">
                                Coursera
                            </p>
                            <p className="paragraph__100--medium">2023.</p>
                            <hr />
                        </div>
                        <div className="education-cv__course">
                            <h3 className="heading__300--bold education-cv__course-name">
                                Graphic Design degree.
                            </h3>
                            <p className="paragraph__200--medium education-cv__university course-description">
                                Focus on visual communication and digital
                                products.
                            </p>
                            <p className="heading__400--regular education-cv__university">
                                Universidad Los Libertadores.
                            </p>
                            <p className="paragraph__100--medium">2014.</p>
                            <hr />
                        </div>
                    </article>
                </motion.section>

                <section className="skills-cv">
                    <img
                        className="icon"
                        src={Skills}
                        alt="Skills icon"
                        loading="lazy"
                    />
                    <article className="skills-cv__skills-section-container">
                        <h2 className="heading__100--bold subtitle">Skills</h2>

                        <div className="skills-cv__skills-container">
                            <div className="skills-cv__skill">
                                <h3 className="heading__300--bold skills-cv__field">
                                    Design
                                </h3>

                                <div className="skills-cv__container-items">
                                    <div className="skills-cv__item">
                                        <Chip label="UI/Visual Design" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Design Systems" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Design Token Architecture" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Design Tokens" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Component Architecture" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Theming" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Governance" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Responsive Design" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Accessibility (WCAG)" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Interaction Design" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Prototyping" />
                                    </div>
                                </div>
                            </div>

                            <div className="skills-cv__skill">
                                <h3 className="heading__300--bold skills-cv__field">
                                    Frontend & Technical
                                </h3>

                                <div className="skills-cv__container-items">
                                    <div className="skills-cv__item">
                                        <Chip label="HTML/CSS/SCSS" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="JavaScript" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="TypeScript" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="React" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Design-to-code workflows" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Git/GitHub" />
                                    </div>
                                </div>
                            </div>

                            <div className="skills-cv__skill">
                                <h3 className="heading__300--bold skills-cv__field">
                                    Tools
                                </h3>

                                <div className="skills-cv__container-items">
                                    <div className="skills-cv__item">
                                        <Chip label="Figma" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Storybook" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="VS Code" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Node.js / API integration" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Framer Motion" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Supernova" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="Claude Code" />
                                    </div>
                                    <div className="skills-cv__item">
                                        <Chip label="AI-assisted development" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                </section>

                <section className="languages-cv">
                    <img
                        className="icon"
                        src={Languages}
                        alt="Languages icon"
                        loading="lazy"
                    />
                    <article className="languages-cv__text-box">
                        <h2 className="heading__200--bold subtitle">
                            Languages
                        </h2>
                        <div className="languages-cv__container-items">
                            <div className="languages-cv__item">
                                <Chip
                                    label="English"
                                    proficiency="C1 - Advanced, EF SET Certified"
                                />
                            </div>
                            <div className="languages-cv__item">
                                <Chip
                                    label="Portuguese"
                                    proficiency="Limited Working Proficiency (B1)"
                                />
                            </div>
                            <div className="languages-cv__item">
                                <Chip label="Spanish" proficiency="Native" />
                            </div>
                        </div>
                    </article>
                </section>

                <section className="hobbies-cv">
                    <img
                        className="icon"
                        src={Hobbies}
                        alt="Hobbies icon"
                        loading="lazy"
                    />
                    <div className="hobbies-cv__text-box">
                        <h2 className="heading__200--bold subtitle">Hobbies</h2>
                        <div className="hobbies-cv__icons">
                            <img
                                className="hobbies-cv__icon"
                                src={Soccer}
                                alt="Soccer icon"
                                loading="lazy"
                            />
                            <img
                                className="hobbies-cv__icon"
                                src={Ride}
                                alt="Biking icon"
                                loading="lazy"
                            />
                            <img
                                className="hobbies-cv__icon"
                                src={Paint}
                                alt="Painting icon"
                                loading="lazy"
                            />
                            <img
                                className="hobbies-cv__icon"
                                src={Cook}
                                alt="Cooking icon"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </section>

                <section className="download-cv">
                    <h2 className="display__200--regular subtitle">
                        Let’s talk
                    </h2>
                    <div className="download-cv__btns">
                        <a
                            href="/cv-sebastian-gonzalez.pdf"
                            download="cv-sebastian-gonzalez.pdf"
                        >
                            <Button
                                type="button"
                                buttonStyle="btn--primary"
                                buttonSize="btn--lg"
                                onClick={() =>
                                    trackEvent({
                                        action: 'Download CV PDF',
                                        category: 'CV',
                                        label: 'DownloadPDFButton',
                                    })
                                }
                            >
                                Download PDF
                            </Button>
                        </a>
                    </div>
                </section>
            </main>
        </>
    )
}

export default CV
