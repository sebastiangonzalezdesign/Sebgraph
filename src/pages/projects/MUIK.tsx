import React, { Fragment, useState, useEffect } from 'react'
import { MUIK as MUIKDS } from '../../dataPortfolio'
import { trackPageView } from '../../services/analytics'
import BackButton from '../../components/BackButton'
import SEO from '../../components/SEO'
import { seoConfig } from '../../seoConfig'
import { Button } from '../../components/Button'
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import { MUIKLogo } from '../../components/MUIKLogo'

const MUIK = () => {
    const [dataPortfolio] = useState(MUIKDS)

    useEffect(() => {
        trackPageView('/projects/MUIK')
    }, [])

    useEffect(() => {
        import('./ProjectStyles.scss')
    }, [])

    return (
        <Fragment>
            <SEO
                {...seoConfig.muikProject}
                structuredData={seoConfig.muikProject.structuredData}
            />
            {dataPortfolio.map((dataPortfolio) => (
                <section
                    key={dataPortfolio.id}
                    className="modal__container MUIK-case-study"
                >
                    <BackButton />

                    <div className="modal__header modal__header-MUIK">
                        <div className="modal__header__text-box">
                            <h1 className="display__200--bold modal__header__title">
                                {dataPortfolio.headTitle}
                            </h1>
                            <article className="modal__header__info-content">
                                <p className="paragraph__100--medium">
                                    <strong>{dataPortfolio.roleTitle} </strong>
                                    {dataPortfolio.role}
                                </p>
                                <p className="paragraph__100--medium">
                                    <strong>{dataPortfolio.dateTitle} </strong>
                                    {dataPortfolio.date}
                                </p>
                                <p className="paragraph__100--medium">
                                    <strong>
                                        {dataPortfolio.companyTitle}{' '}
                                    </strong>
                                    {dataPortfolio.company}
                                </p>
                            </article>
                        </div>
                        <figure className="muik-case-study__hero-preview">
                            <img
                                src="/images/projects/MUIK/product-home.png"
                                width={2880}
                                height={2344}
                                alt="MUIK home page showing the React component library, token system, motion examples, and documentation"
                            />
                            <figcaption className="paragraph__200--regular">
                                A public React source library with real
                                components, tokens, documentation, and
                                validation infrastructure.
                            </figcaption>
                        </figure>
                    </div>

                    <section className="modal__project-info">
                        <article className="project-info__container MUIK-container">
                            <MUIKLogo className="MUIKLogo" />
                            <div className="project-info__text-box">
                                <span className="paragraph__300--medium">
                                    {dataPortfolio.subtitleResume}
                                </span>
                                <h2 className="heading__300--bold project-info__name">
                                    {dataPortfolio.titleResume}
                                </h2>
                                <p className="paragraph__100--medium">
                                    {dataPortfolio.contentResume}
                                </p>
                                <p className="paragraph__100--medium">
                                    {dataPortfolio.contentResume2}
                                </p>
                            </div>
                        </article>
                    </section>

                    <section className="modal__tldr-section">
                        <div
                            className="modal__role-tags"
                            aria-label="Project disciplines and technologies"
                        >
                            <span className="modal__role-tag">
                                Design systems
                            </span>
                            <span className="modal__role-tag">React</span>
                            <span className="modal__role-tag">TypeScript</span>
                            <span className="modal__role-tag">SCSS</span>
                            <span className="modal__role-tag">
                                Framer Motion
                            </span>
                            <span className="modal__role-tag">Storybook</span>
                            <span className="modal__role-tag">Vitest</span>
                        </div>
                        <div className="modal__collaboration-callout">
                            <p className="paragraph__200--medium">
                                <strong>
                                    Independent work, not production work.
                                </strong>{' '}
                                MUIK demonstrates how I translate design-system
                                principles into React components. My
                                professional design-systems work remains
                                separate evidence of experience in production
                                environments.
                            </p>
                        </div>
                    </section>

                    <section className="muik-story-section">
                        <div className="muik-story-section__copy">
                            <span className="paragraph__300--medium">
                                Component architecture
                            </span>
                            <h2 className="display__100--bold modal__title">
                                From motion exploration to reusable behavior
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.implementationContent}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                The central question changed from “How should
                                this move?” to “How can this behavior stay
                                predictable when someone else composes it?”
                                Controlled and uncontrolled states, forwarded
                                native attributes, clear callbacks, and
                                compatibility exports became part of the
                                design—not implementation details added later.
                            </p>
                        </div>
                        <figure className="muik-story-section__visual">
                            <img
                                src="/images/projects/MUIK/component-catalog.png"
                                loading="lazy"
                                width={2880}
                                height={2344}
                                alt="MUIK component catalog showing exported form, display, navigation, and feedback components"
                            />
                            <figcaption className="paragraph__200--regular">
                                Components are organized around reusable product
                                needs, not isolated animation demos.
                            </figcaption>
                        </figure>
                    </section>

                    <section className="muik-story-section muik-story-section--reverse">
                        <div className="muik-story-section__copy">
                            <span className="paragraph__300--medium">
                                Tokens and theming
                            </span>
                            <h2 className="display__100--bold modal__title">
                                One semantic contract across themes
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                Raw color scales feed semantic tokens for
                                backgrounds, text, borders, surfaces, and
                                feedback. Components consume those semantic
                                names, so light and dark themes can change
                                without replacing component logic.
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                Typography, spacing, radius, shadows, motion,
                                and z-index use the same system-level approach.
                                Compatibility aliases preserve older names while
                                the canonical token contract evolves.
                            </p>
                        </div>
                        <div className="muik-story-section__visual">
                            <div className="muik-case-study__theme-pair">
                                <figure>
                                    <img
                                        src="/images/projects/MUIK/token-explorer-light.png"
                                        loading="lazy"
                                        width={2880}
                                        height={2344}
                                        alt="MUIK token explorer in the light theme"
                                    />
                                    <figcaption className="paragraph__200--regular">
                                        Light theme
                                    </figcaption>
                                </figure>
                                <figure>
                                    <img
                                        src="/images/projects/MUIK/token-explorer.png"
                                        loading="lazy"
                                        width={2880}
                                        height={2344}
                                        alt="MUIK token explorer in the dark theme"
                                    />
                                    <figcaption className="paragraph__200--regular">
                                        Dark theme
                                    </figcaption>
                                </figure>
                            </div>
                        </div>
                    </section>

                    <section className="muik-motion-band">
                        <div className="muik-motion-band__content">
                            <span className="paragraph__300--medium">
                                Motion architecture
                            </span>
                            <h2 className="display__100--bold modal__title">
                                Motion communicates state
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                Shared duration and easing values make motion
                                repeatable across routes, loading states,
                                overlays, controls, and feedback. Decorative
                                motion and essential interaction feedback are
                                handled separately so reduced-motion preferences
                                can remove movement without removing meaning.
                            </p>
                            <p className="paragraph__200--regular">
                                The source subscribes to runtime media-query
                                changes rather than reading the preference only
                                once.
                            </p>
                        </div>
                        <figure>
                            <img
                                src="/images/projects/MUIK/motion-tokens.png"
                                loading="lazy"
                                width={2880}
                                height={2344}
                                alt="MUIK motion token examples showing implemented duration and easing patterns"
                            />
                            <figcaption className="paragraph__200--regular">
                                Duration and easing are exposed as interactive
                                system values, not component-specific effects.
                            </figcaption>
                        </figure>
                    </section>

                    <section className="muik-a11y-section">
                        <div className="muik-a11y-section__intro">
                            <span className="paragraph__300--medium">
                                Accessibility and interaction
                            </span>
                            <h2 className="display__100--bold modal__title">
                                Behavior is part of the component contract
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.accessibilityContent}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                Modal and Drawer examples verify focus entry,
                                containment, restoration, Escape dismissal, body
                                scroll locking, and accessible naming. These
                                checks support accessibility work but do not
                                claim full WCAG conformance. Manual VoiceOver
                                verification remains outstanding.
                            </p>
                        </div>
                        <div className="muik-a11y-section__evidence">
                            <figure>
                                <img
                                    src="/images/projects/MUIK/modal-interaction.png"
                                    loading="lazy"
                                    width={2880}
                                    height={2344}
                                    alt="Open MUIK modal with a named dialog, visible actions, focus guidance, and dismissal controls"
                                />
                                <figcaption className="paragraph__200--regular">
                                    Modal: focus containment and restoration.
                                </figcaption>
                            </figure>
                            <figure>
                                <img
                                    src="/images/projects/MUIK/drawer-interaction.png"
                                    loading="lazy"
                                    width={2880}
                                    height={2344}
                                    alt="Open MUIK navigation drawer with portal content and keyboard-accessible actions"
                                />
                                <figcaption className="paragraph__200--regular">
                                    Drawer: portal layering, navigation, and
                                    scroll locking.
                                </figcaption>
                            </figure>
                        </div>
                    </section>

                    <section className="muik-decisions">
                        <div className="muik-decisions__intro">
                            <span className="paragraph__300--medium">
                                Architecture
                            </span>
                            <h2 className="display__100--bold modal__title">
                                Engineering decisions and trade-offs
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                The goal was not to add technical surface area.
                                Each decision solved a specific reuse,
                                consistency, or interaction problem.
                            </p>
                        </div>
                        <div className="muik-decisions__grid">
                            <article>
                                <h3 className="heading__300--bold">
                                    Component state and APIs
                                </h3>
                                <p className="paragraph__100--regular">
                                    <strong>Problem:</strong> consumers may need
                                    either internal state or application
                                    ownership. <strong>Approach:</strong>{' '}
                                    Checkbox and Toggle support controlled and
                                    uncontrolled patterns while forwarding
                                    native attributes. <strong>Why:</strong> the
                                    API stays flexible without requiring a
                                    separate interaction model.
                                </p>
                                <pre aria-label="Controlled and uncontrolled checkbox state">
                                    <code>
                                        {
                                            'const isChecked = checked ?? uncontrolledChecked;'
                                        }
                                    </code>
                                </pre>
                            </article>
                            <article>
                                <h3 className="heading__300--bold">
                                    Semantic tokens
                                </h3>
                                <p className="paragraph__100--regular">
                                    <strong>Problem:</strong> components break
                                    when a theme needs different raw values.{' '}
                                    <strong>Approach:</strong> primitives feed
                                    semantic mappings for intent such as text
                                    primary and surface. <strong>Why:</strong>{' '}
                                    light and dark themes can change without
                                    changing component logic.
                                </p>
                                <pre aria-label="Semantic theme mapping">
                                    <code>
                                        {
                                            'text-primary: map.get(colors.$gray, 900),'
                                        }
                                    </code>
                                </pre>
                            </article>
                            <article>
                                <h3 className="heading__300--bold">
                                    Overlay architecture
                                </h3>
                                <p className="paragraph__100--regular">
                                    <strong>Problem:</strong> overlays can
                                    conflict in stacking order and keyboard
                                    behavior. <strong>Approach:</strong> Modal
                                    and Drawer use portals, explicit z-index
                                    layers, focus containment and restoration,
                                    Escape handling, and body-scroll locking.{' '}
                                    <strong>Why:</strong> nested or repeated
                                    patterns remain predictable.
                                </p>
                            </article>
                            <article>
                                <h3 className="heading__300--bold">
                                    Reduced motion
                                </h3>
                                <p className="paragraph__100--regular">
                                    <strong>Problem:</strong> motion can support
                                    understanding while still becoming
                                    uncomfortable. <strong>Approach:</strong>{' '}
                                    interaction motion combines Framer Motion
                                    with a live media-query subscription.{' '}
                                    <strong>Why:</strong> movement is reduced
                                    without removing state feedback, including
                                    when the preference changes during use.
                                </p>
                                <pre aria-label="Runtime reduced-motion preference">
                                    <code>
                                        {
                                            'return framerPreference || mediaPreference;'
                                        }
                                    </code>
                                </pre>
                            </article>
                            <article>
                                <h3 className="heading__300--bold">
                                    Route-level code splitting
                                </h3>
                                <p className="paragraph__100--regular">
                                    <strong>Problem:</strong> documentation and
                                    examples made the first entry unnecessarily
                                    heavy. <strong>Approach:</strong> each
                                    documentation and example route is loaded
                                    independently with React.lazy.{' '}
                                    <strong>Why:</strong> visitors receive the
                                    shell quickly while route-specific code and
                                    styles load when needed.
                                </p>
                                <pre aria-label="Lazy-loaded documentation route">
                                    <code>
                                        {
                                            "const Components = lazy(() => import('./app/pages/docs/components'));"
                                        }
                                    </code>
                                </pre>
                            </article>
                        </div>
                    </section>

                    <section className="modal__define__box muik-quality">
                        <article className="modal__main-text-box">
                            <h2 className="display__100--bold modal__title">
                                Engineering quality
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                Validation focused on outcomes: component
                                behavior, accessible interaction, compatibility,
                                initial loading, and dependency risk.
                            </p>
                        </article>

                        <dl
                            className="muik-quality__metrics"
                            aria-label="Verified engineering metrics"
                        >
                            <div className="muik-quality__metric">
                                <dt className="heading__300--bold">144</dt>
                                <dd className="paragraph__200--regular">
                                    Passing tests across component behavior,
                                    accessibility, themes, layering,
                                    compatibility, and motion.
                                </dd>
                            </div>
                            <div className="muik-quality__metric">
                                <dt className="heading__300--bold">−40.7%</dt>
                                <dd className="paragraph__200--regular">
                                    Lower initial JavaScript entry: 702,984 B to
                                    416,610 B.
                                </dd>
                            </div>
                            <div className="muik-quality__metric">
                                <dt className="heading__300--bold">−51.9%</dt>
                                <dd className="paragraph__200--regular">
                                    Lower initial CSS entry: 274,525 B to
                                    132,081 B.
                                </dd>
                            </div>
                            <div className="muik-quality__metric">
                                <dt className="heading__300--bold">0</dt>
                                <dd className="paragraph__200--regular">
                                    Reported production dependency
                                    vulnerabilities in the release candidate
                                    audit.
                                </dd>
                            </div>
                        </dl>

                        <div className="muik-quality__comparison">
                            <h3 className="heading__300--bold">
                                Initial-entry comparison
                            </h3>
                            <table>
                                <caption className="paragraph__200--regular">
                                    Route-level loading reduced the initial
                                    entry; route-specific assets load when
                                    required. These figures are not reductions
                                    to the combined size of all generated
                                    assets.
                                </caption>
                                <thead>
                                    <tr>
                                        <th scope="col">Measurement</th>
                                        <th scope="col">Before</th>
                                        <th scope="col">After</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="row">Initial JavaScript</th>
                                        <td>702,984 B</td>
                                        <td>416,610 B</td>
                                    </tr>
                                    <tr>
                                        <th scope="row">Initial CSS</th>
                                        <td>274,525 B</td>
                                        <td>132,081 B</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="muik-conclusion">
                        <div>
                            <span className="paragraph__300--medium">
                                What I learned
                            </span>
                            <h2 className="display__100--bold modal__title">
                                Moving from component appearance to system
                                behavior
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                MUIK helped me move beyond defining how
                                components should look and behave, toward
                                understanding how they are architected,
                                implemented, tested, and maintained.
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                It reinforced my interest in bridging design
                                systems and frontend engineering, where design
                                decisions become reusable, accessible, and
                                functional interfaces.
                            </p>
                        </div>
                        <div className="modal__button-group">
                            <Button
                                className="modal__button-project"
                                href="https://motion.sebastiangonzalez.design/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit the live MUIK project (opens in a new tab)"
                                iconRight={<ArrowTopRightOnSquareIcon />}
                            >
                                Live MUIK demo
                            </Button>
                            <Button
                                className="modal__button-project"
                                href="https://github.com/sebastiangonzalezdesign/ui-motion-kit"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View the MUIK source repository on GitHub (opens in a new tab)"
                                iconRight={<ArrowTopRightOnSquareIcon />}
                            >
                                View source
                            </Button>
                        </div>
                    </section>

                    <article className="modal__text-box">
                        <h2 className="display__200--regular modal__title modal__end__text">
                            Thank you
                        </h2>
                    </article>
                </section>
            ))}
        </Fragment>
    )
}

export default MUIK
