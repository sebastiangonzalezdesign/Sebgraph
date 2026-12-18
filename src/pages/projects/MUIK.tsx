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
                                {dataPortfolio.heroCaption}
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
                            <span className="modal__role-tag">{dataPortfolio.roleTag1}</span>
                            <span className="modal__role-tag">{dataPortfolio.roleTag2}</span>
                            <span className="modal__role-tag">{dataPortfolio.roleTag3}</span>
                            <span className="modal__role-tag">{dataPortfolio.roleTag4}</span>
                            <span className="modal__role-tag">{dataPortfolio.roleTag5}</span>
                            <span className="modal__role-tag">{dataPortfolio.roleTag6}</span>
                            <span className="modal__role-tag">{dataPortfolio.roleTag7}</span>
                        </div>
                        <div className="modal__collaboration-callout">
                            <p className="paragraph__200--medium">
                                <strong>{dataPortfolio.tldrTitle}</strong>{' '}
                                {dataPortfolio.tldrContent}
                            </p>
                        </div>
                    </section>

                    <section className="muik-story-section">
                        <div className="muik-story-section__copy">
                            <span className="paragraph__300--medium">
                                {dataPortfolio.componentSectionLabel}
                            </span>
                            <h2 className="display__100--bold modal__title">
                                {dataPortfolio.componentTitle}
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.implementationContent}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.componentContent}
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
                                {dataPortfolio.componentCaption}
                            </figcaption>
                        </figure>
                    </section>

                    <section className="muik-story-section muik-story-section--reverse">
                        <div className="muik-story-section__copy">
                            <span className="paragraph__300--medium">
                                {dataPortfolio.tokensSectionLabel}
                            </span>
                            <h2 className="display__100--bold modal__title">
                                {dataPortfolio.tokensTitle}
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.tokensContent1}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.tokensContent2}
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
                                        {dataPortfolio.lightThemeCaption}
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
                                        {dataPortfolio.darkThemeCaption}
                                    </figcaption>
                                </figure>
                            </div>
                        </div>
                    </section>

                    <section className="muik-motion-band">
                        <div className="muik-motion-band__content">
                            <span className="paragraph__300--medium">
                                {dataPortfolio.motionSectionLabel}
                            </span>
                            <h2 className="display__100--bold modal__title">
                                {dataPortfolio.motionTitle}
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.motionContent1}
                            </p>
                            <p className="paragraph__200--regular">
                                {dataPortfolio.motionContent2}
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
                                {dataPortfolio.motionCaption}
                            </figcaption>
                        </figure>
                    </section>

                    <section className="muik-a11y-section">
                        <div className="muik-a11y-section__intro">
                            <span className="paragraph__300--medium">
                                {dataPortfolio.a11ySectionLabel}
                            </span>
                            <h2 className="display__100--bold modal__title">
                                {dataPortfolio.a11yTitle}
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.accessibilityContent}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.a11yContent}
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
                                    {dataPortfolio.modalCaption}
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
                                    {dataPortfolio.drawerCaption}
                                </figcaption>
                            </figure>
                        </div>
                    </section>

                    <section className="muik-decisions">
                        <div className="muik-decisions__intro">
                            <span className="paragraph__300--medium">
                                {dataPortfolio.decisionsSectionLabel}
                            </span>
                            <h2 className="display__100--bold modal__title">
                                {dataPortfolio.decisionsTitle}
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.decisionsIntro}
                            </p>
                        </div>
                        <div className="muik-decisions__grid">
                            <article>
                                <h3 className="heading__300--bold">
                                    {dataPortfolio.stateTitle}
                                </h3>
                                <p className="paragraph__100--regular">
                                    {dataPortfolio.stateContent}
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
                                    {dataPortfolio.semanticTitle}
                                </h3>
                                <p className="paragraph__100--regular">
                                    {dataPortfolio.semanticContent}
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
                                    {dataPortfolio.overlayTitle}
                                </h3>
                                <p className="paragraph__100--regular">
                                    {dataPortfolio.overlayContent}
                                </p>
                            </article>
                            <article>
                                <h3 className="heading__300--bold">
                                    {dataPortfolio.reducedTitle}
                                </h3>
                                <p className="paragraph__100--regular">
                                    {dataPortfolio.reducedContent}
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
                                    {dataPortfolio.splittingTitle}
                                </h3>
                                <p className="paragraph__100--regular">
                                    {dataPortfolio.splittingContent}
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
                                {dataPortfolio.qualityTitle}
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.qualityIntro}
                            </p>
                        </article>

                        <dl
                            className="muik-quality__metrics"
                            aria-label="Verified engineering metrics"
                        >
                            <div className="muik-quality__metric">
                                <dt className="heading__300--bold">{dataPortfolio.qualityMetric1Value}</dt>
                                <dd className="paragraph__200--regular">
                                    {dataPortfolio.qualityMetric1Text}
                                </dd>
                            </div>
                            <div className="muik-quality__metric">
                                <dt className="heading__300--bold">{dataPortfolio.qualityMetric2Value}</dt>
                                <dd className="paragraph__200--regular">
                                    {dataPortfolio.qualityMetric2Text}
                                </dd>
                            </div>
                            <div className="muik-quality__metric">
                                <dt className="heading__300--bold">{dataPortfolio.qualityMetric3Value}</dt>
                                <dd className="paragraph__200--regular">
                                    {dataPortfolio.qualityMetric3Text}
                                </dd>
                            </div>
                            <div className="muik-quality__metric">
                                <dt className="heading__300--bold">{dataPortfolio.qualityMetric4Value}</dt>
                                <dd className="paragraph__200--regular">
                                    {dataPortfolio.qualityMetric4Text}
                                </dd>
                            </div>
                        </dl>

                        <div className="muik-quality__comparison">
                            <h3 className="heading__300--bold">
                                {dataPortfolio.qualityComparisonTitle}
                            </h3>
                            <table>
                                <caption className="paragraph__200--regular">
                                    {dataPortfolio.qualityCaption}
                                </caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{dataPortfolio.qualityTableMeasurement}</th>
                                        <th scope="col">{dataPortfolio.qualityTableBefore}</th>
                                        <th scope="col">{dataPortfolio.qualityTableAfter}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="row">{dataPortfolio.qualityTableJavaScript}</th>
                                        <td>{dataPortfolio.qualityTableBeforeJS}</td>
                                        <td>{dataPortfolio.qualityTableAfterJS}</td>
                                    </tr>
                                    <tr>
                                        <th scope="row">{dataPortfolio.qualityTableCSS}</th>
                                        <td>{dataPortfolio.qualityTableBeforeCSS}</td>
                                        <td>{dataPortfolio.qualityTableAfterCSS}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="muik-conclusion">
                        <div>
                            <span className="paragraph__300--medium">
                                {dataPortfolio.conclusionLabel}
                            </span>
                            <h2 className="display__100--bold modal__title">
                                {dataPortfolio.conclusionTitle}
                            </h2>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.conclusionContent1}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.conclusionContent2}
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
                                {dataPortfolio.liveButton}
                            </Button>
                            <Button
                                className="modal__button-project"
                                href="https://github.com/sebastiangonzalezdesign/ui-motion-kit"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View the MUIK source repository on GitHub (opens in a new tab)"
                                iconRight={<ArrowTopRightOnSquareIcon />}
                            >
                                {dataPortfolio.sourceButton}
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
