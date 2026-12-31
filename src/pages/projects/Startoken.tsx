import React, { Fragment, useState, useEffect } from 'react'
import { Startoken as StartokenDS } from '../../dataPortfolio'
import { trackPageView } from '../../services/analytics'
import BackButton from '../../components/BackButton'
import ImageModalZoom from '../../components/ImageModalZoom'
import SEO from '../../components/SEO'
import { seoConfig } from '../../seoConfig'
import { Button } from '../../components/Button'
import Video from '../../components/Video'
import {
    ArrowTopRightOnSquareIcon,
    RocketLaunchIcon,
    BoltIcon,
    WrenchScrewdriverIcon,
    CubeTransparentIcon,
} from '@heroicons/react/24/outline'

const Startoken = () => {
    const [dataPortfolio] = useState(StartokenDS)

    useEffect(() => {
        trackPageView('/projects/startoken')
    }, [])

    // Dynamically load project styles so large CSS isn't inlined during prerender
    useEffect(() => {
        import('./ProjectStyles.scss')
    }, [])

    return (
        <Fragment>
            <SEO
                {...seoConfig.startoken}
                structuredData={seoConfig.startoken.structuredData}
            />
            {dataPortfolio.map((dataPortfolio) => (
                /* CONTAINER */
                <section key={dataPortfolio.id} className="modal__container">
                    <BackButton />
                    {/* Section portfolio header */}
                    <div className="modal__header modal__header-startoken">
                        <div className="modal__header__text-box">
                            <h1 className="display__200--bold modal__header__title">
                                {dataPortfolio.headTitle}
                            </h1>
                            <article className="modal__header__info-content">
                                <p className="paragraph__100--medium">
                                    <strong> {dataPortfolio.roleTitle} </strong>
                                    {dataPortfolio.role}
                                </p>
                                <p className="paragraph__100--medium">
                                    <strong> {dataPortfolio.dateTitle} </strong>
                                    {dataPortfolio.date}
                                </p>
                                <p className="paragraph__100--medium">
                                    <strong>
                                        {' '}
                                        {dataPortfolio.companyTitle}{' '}
                                    </strong>
                                    {dataPortfolio.company}
                                </p>
                            </article>
                        </div>
                    </div>

                    {/* Section project info */}
                    <section className="modal__project-info">
                        <article className="project-info__container">
                            <img
                                className="project-info__img"
                                src="/images/projects/startoken/project-startoken.webp"
                                loading="lazy"
                                width={1000}
                                height={360}
                                alt="Startoken design token management platform"
                            />
                            <div className="project-info__text-box">
                                <span className="paragraph__300--medium">
                                    {dataPortfolio.subtitleResume}
                                </span>
                                <h3 className="heading__300--bold project-info__name">
                                    {dataPortfolio.titleResume}
                                </h3>
                                <p className="paragraph__100--medium">
                                    {dataPortfolio.contentResume}
                                </p>
                                <p className="paragraph__100--medium">
                                    {dataPortfolio.contentResume2}
                                </p>
                            </div>
                        </article>
                    </section>

                    {/* Focus Summary */}
                    <section className="modal__tldr-section">
                        <div className="modal__role-tags">
                            <span className="modal__role-tag">
                                Design Systems
                            </span>
                            <span className="modal__role-tag">
                                Design Tokens
                            </span>
                            <span className="modal__role-tag">Standards</span>
                            <span className="modal__role-tag">Validation</span>
                            <span className="modal__role-tag">Pipeline</span>
                            <span className="modal__role-tag">TypeScript</span>
                        </div>
                        <p
                            className="paragraph__100--medium"
                            style={{ marginBottom: '1rem' }}
                        >
                            A system for moving design tokens from Figma and
                            structured input through normalization, alias
                            resolution, theme handling, and CSS, SCSS, or JSON
                            output. The web pipeline, Figma plugin, and API
                            integration are separate implementation surfaces.
                        </p>
                    </section>

                    {/* Section 1: Context */}
                    <section className="modal__define__box">
                        <article className="modal__main-text-box">
                            <h1 className="display__100--bold modal__title">
                                {dataPortfolio.contextTitle}
                            </h1>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.contextDescription}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.contextDescription2}
                            </p>
                        </article>
                    </section>

                    {/* Section 2: Problem */}
                    <section className="modal__template startoken-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                {dataPortfolio.problemTitle}
                            </h1>
                            <div className="modal__define__box-goals">
                                <p className="paragraph__100--regular modal__paragraph">
                                    {dataPortfolio.problemDescription}
                                </p>
                                <ol className="modal__define__goal-list">
                                    <li className="paragraph__200--regular modal__define__goal-item">
                                        {dataPortfolio.problem1}
                                    </li>
                                    <li className="paragraph__200--regular modal__define__goal-item">
                                        {dataPortfolio.problem2}
                                    </li>
                                    <li className="paragraph__200--regular modal__define__goal-item">
                                        {dataPortfolio.problem3}
                                    </li>
                                    <li className="paragraph__200--regular modal__define__goal-item">
                                        {dataPortfolio.problem4}
                                    </li>
                                </ol>
                            </div>
                        </article>
                    </section>

                    {/* Section 3: Strategy */}
                    <section className="modal__template startoken-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                {dataPortfolio.strategyTitle}
                            </h1>
                            <div className="modal__define__box-goals">
                                <p className="paragraph__100--regular modal__paragraph">
                                    {dataPortfolio.strategyDescription}
                                </p>
                            </div>
                        </article>

                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.strategy1Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.strategy1}
                            </p>
                        </article>

                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.strategy2Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.strategy2}
                            </p>
                        </article>

                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.strategy3Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.strategy3}
                            </p>
                        </article>

                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.strategy4Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.strategy4}
                            </p>
                        </article>
                    </section>

                    {/* Section 4: Architecture */}
                    <section className="modal__template startoken-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                {dataPortfolio.architectureTitle}
                            </h1>
                            <div className="modal__define__box-goals">
                                <p className="paragraph__100--regular modal__paragraph">
                                    {dataPortfolio.architectureDescription}
                                </p>
                            </div>
                        </article>

                        <ImageModalZoom src="/images/projects/startoken/pipeline-architecture.webp">
                            <picture className="modal__img-container">
                                <source
                                    srcSet="/images/projects/startoken/pipeline-architecture.webp"
                                    media="(max-width:900px)"
                                />
                                <img
                                    className="modal__img-complete"
                                    src="/images/projects/startoken/pipeline-architecture.webp"
                                    loading="lazy"
                                    width={1920}
                                    height={1080}
                                    alt="Design Token Pipeline Architecture"
                                />
                            </picture>
                        </ImageModalZoom>

                        {/* Architecture detail: Alias Resolution */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.architectureDetail1Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.architectureDetail1}
                            </p>
                        </article>

                        {/* Architecture detail: Theme Extraction */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.architectureDetail2Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.architectureDetail2}
                            </p>
                        </article>

                        {/* Architecture detail: Deterministic Transformation */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.architectureDetail3Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.architectureDetail3}
                            </p>
                        </article>

                        {/* Architecture detail: Zero-Dependency Engine */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.architectureDetail4Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.architectureDetail4}
                            </p>
                        </article>

                        {/* Architecture detail: Theme Extraction */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.architectureDetail5Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.architectureDetail5}
                            </p>
                        </article>

                        {/* Monorepo callout */}
                        <div className="modal__collaboration-callout">
                            <p className="paragraph__200--medium">
                                <strong>Monorepo Strategy:</strong>{' '}
                                {dataPortfolio.architectureMonorepo}
                            </p>
                        </div>
                    </section>

                    {/* Section 5: System Design Decisions */}
                    <section className="modal__template startoken-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                {dataPortfolio.systemDecisionsTitle}
                            </h1>
                            <div className="modal__define__box-goals">
                                <p className="paragraph__100--regular modal__paragraph">
                                    {dataPortfolio.systemDecisionsDescription}
                                </p>
                            </div>
                        </article>

                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.systemDecision1Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.systemDecision1}
                            </p>
                        </article>

                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.systemDecision2Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.systemDecision2}
                            </p>
                        </article>

                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.systemDecision3Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.systemDecision3}
                            </p>
                        </article>

                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.systemDecision4Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.systemDecision4}
                            </p>
                        </article>
                    </section>

                    {/* Section 6: Execution */}
                    <section className="modal__template startoken-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                {dataPortfolio.executionTitle}
                            </h1>
                            <p className="paragraph__100--regular modal__paragraph">
                                {dataPortfolio.executionDescription}
                            </p>
                        </article>

                        {/* Execution 1: Interactive Pipeline Demo */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.execution1Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.execution1Description}
                            </p>
                        </article>
                        <Video
                            src="/images/projects/startoken/end-end-app.mp4"
                            className="modal__video"
                            poster="/images/projects/startoken/project-startoken.webp"
                            muted={true}
                            loop={true}
                            autoPlay={true}
                            preload="metadata"
                            loading="lazy"
                        />

                        {/* Execution 2: Figma Plugin Export */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.execution2Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.execution2Description}
                            </p>
                        </article>
                        <Video
                            src="/images/projects/startoken/Figma-plugin.mp4"
                            className="modal__video"
                            poster="/images/projects/startoken/pipeline-architecture.webp"
                            muted={true}
                            loop={true}
                            autoPlay={true}
                            controls={false}
                            preload="metadata"
                            loading="lazy"
                        />

                        {/* Execution 3: Token Preview */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.execution3Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.execution3Description}
                            </p>
                        </article>
                        <Video
                            src="/images/projects/startoken/preview.mp4"
                            className="modal__video"
                            poster="/images/projects/startoken/project-startoken.webp"
                            muted={true}
                            loop={true}
                            autoPlay={true}
                            controls={false}
                            preload="metadata"
                            loading="lazy"
                        />

                        {/* Execution 4: Naming Playground */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.execution4Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.execution4Description}
                            </p>
                        </article>
                        <Video
                            src="/images/projects/startoken/naming-playground.mp4"
                            className="modal__video"
                            poster="/images/projects/startoken/project-startoken.webp"
                            muted={true}
                            loop={true}
                            autoPlay={true}
                            controls={false}
                            preload="metadata"
                            loading="lazy"
                        />

                        {/* Execution 5: Token Libraries */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.execution5Title}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.execution5Description}
                            </p>
                        </article>
                        <Video
                            src="/images/projects/startoken/my-library.mp4"
                            className="modal__video"
                            poster="/images/projects/startoken/project-startoken.webp"
                            muted={true}
                            loop={true}
                            autoPlay={true}
                            controls={false}
                            preload="metadata"
                            loading="lazy"
                        />
                    </section>

                    {/* Section 7: Outcome */}
                    <section className="modal__template startoken-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                {dataPortfolio.outcomeTitle}
                            </h1>
                            <div className="modal__define__box-goals">
                                <p className="paragraph__100--regular modal__paragraph">
                                    {dataPortfolio.outcomeDescription}
                                </p>
                                <p className="paragraph__100--regular modal__paragraph">
                                    {dataPortfolio.outcomeDetail}
                                </p>
                            </div>
                        </article>
                    </section>

                    {/* Section 8: What I Learned */}
                    <section className="modal__template startoken-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                {dataPortfolio.learnedTitle}
                            </h1>
                            <div className="modal__define__box-goals">
                                <p className="paragraph__100--regular modal__paragraph">
                                    {dataPortfolio.learnedDescription1}
                                </p>
                                {dataPortfolio.learnedDescription2 && (
                                    <p className="paragraph__100--regular modal__paragraph">
                                        {dataPortfolio.learnedDescription2}
                                    </p>
                                )}
                                {dataPortfolio.learnedDescription3 && (
                                    <p className="paragraph__100--regular modal__paragraph">
                                        {dataPortfolio.learnedDescription3}
                                    </p>
                                )}
                            </div>
                        </article>
                    </section>

                    {/* Section 9: Impact */}
                    <section className="modal__other-projects modal__end">
                        <article className="modal__secondary-text-box">
                            <h3 className="display__100--bold modal__subtitle">
                                {dataPortfolio.impactTitle}
                            </h3>
                            <p className="paragraph__100--regular modal__paragraph">
                                {dataPortfolio.impactDescription}
                            </p>
                        </article>

                        <div className="modal__impact-highlight">
                            <ul className="paragraph__200--medium modal__impact-list">
                                <li>
                                    <RocketLaunchIcon className="impact-icon" />
                                    <span>{dataPortfolio.impact1}</span>
                                </li>
                                <li>
                                    <BoltIcon className="impact-icon" />
                                    <span>{dataPortfolio.impact2}</span>
                                </li>
                                <li>
                                    <CubeTransparentIcon className="impact-icon" />
                                    <span>{dataPortfolio.impact3}</span>
                                </li>
                                <li>
                                    <WrenchScrewdriverIcon className="impact-icon" />
                                    <span>{dataPortfolio.impact4}</span>
                                </li>
                            </ul>
                        </div>

                        <Button
                            className="modal__button-project"
                            href="https://www.startoken.co/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Visit the Interactive Token Pipeline Demo (opens in new tab)"
                            iconRight={<ArrowTopRightOnSquareIcon />}
                        >
                            Interactive Token Pipeline Demo
                        </Button>
                    </section>

                    {/* Section 8: Why This Matters */}
                    <section className="modal__template startoken-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                {dataPortfolio.whyThisMattersTitle}
                            </h1>
                            <p className="paragraph__100--regular modal__paragraph">
                                {dataPortfolio.whyThisMattersDescription}
                            </p>
                        </article>

                        <div className="modal__collaboration-callout">
                            <p className="paragraph__200--medium">
                                {dataPortfolio.whyThisMattersDetail}
                            </p>
                        </div>
                    </section>

                    {/* Section 7: What I'd Improve Next */}
                    <section className="modal__other-projects modal__end">
                        <article className="modal__secondary-text-box">
                            <h3 className="display__100--bold modal__subtitle">
                                {dataPortfolio.improvementsTitle}
                            </h3>
                            <p className="paragraph__100--regular modal__paragraph">
                                {dataPortfolio.improvementsDescription}
                            </p>
                            <ol className="modal__define__goal-list">
                                <li className="paragraph__200--regular modal__define__goal-item">
                                    {dataPortfolio.improvement1}
                                </li>
                                <li className="paragraph__200--regular modal__define__goal-item">
                                    {dataPortfolio.improvement2}
                                </li>
                                <li className="paragraph__200--regular modal__define__goal-item">
                                    {dataPortfolio.improvement3}
                                </li>
                                <li className="paragraph__200--regular modal__define__goal-item">
                                    {dataPortfolio.improvement4}
                                </li>
                                <li className="paragraph__200--regular modal__define__goal-item">
                                    {dataPortfolio.improvement5}
                                </li>
                            </ol>
                        </article>

                        <div className="modal__final-reflection">
                            <h4 className="paragraph__100--bold">
                                {dataPortfolio.finalReflection}
                            </h4>
                        </div>
                    </section>

                    {/* Section End */}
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

export default Startoken
