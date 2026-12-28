import React, { Fragment, useEffect, useState } from 'react'
import { Affirm as AffirmDS } from '../../dataPortfolio'
import BackButton from '../../components/BackButton'
import MediaPlaceholder from '../../components/MediaPlaceholder'
import ImageModalZoom from '../../components/ImageModalZoom'
import SEO from '../../components/SEO'
import { seoConfig } from '../../seoConfig'
import { trackPageView } from '../../services/analytics'

const Affirm = () => {
    const [dataPortfolio] = useState(AffirmDS)
    useEffect(() => {
        trackPageView('/projects/affirm')
        import('./ProjectStyles.scss')
    }, [])

    return (
        <Fragment>
            <SEO
                {...seoConfig.affirmProject}
                structuredData={seoConfig.affirmProject.structuredData}
            />
            {dataPortfolio.map((dataPortfolio) => (
            <section key={dataPortfolio.id} className="modal__container affirm-case-study">
                <BackButton />

                <div className="modal__header affirm-case-study__header">
                    <div className="modal__header__text-box">
                        <h1 className="display__200--bold modal__header__title">
                            <span>Affirm:</span>
                            <span>Design Systems &amp; Engineering</span>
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
                                <strong>{dataPortfolio.companyTitle} </strong>
                                {dataPortfolio.company}
                            </p>
                        </article>
                    </div>
                </div>

                <section className="modal__project-info">
                    <article className="project-info__container affirm-case-study__intro">
                        <div className="affirm-case-study__intro-media">
                            <ImageModalZoom src="/images/projects/Affirm/project-affirm.webp">
                                <MediaPlaceholder
                                    label={dataPortfolio.overviewPlaceholderLabel as string}
                                    description={dataPortfolio.overviewPlaceholderDescription as string}
                                    src="/images/projects/Affirm/project-affirm.webp"
                                    alt="Affirm Design System project overview"
                                    className="affirm-intro-media-placeholder"
                                />
                            </ImageModalZoom>
                        </div>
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
                        aria-label="Project disciplines"
                    >
                        <span className="modal__role-tag">{dataPortfolio.roleTag1}</span>
                        <span className="modal__role-tag">{dataPortfolio.roleTag2}</span>
                        <span className="modal__role-tag">{dataPortfolio.roleTag3}</span>
                        <span className="modal__role-tag">{dataPortfolio.roleTag4}</span>
                        <span className="modal__role-tag">{dataPortfolio.roleTag5}</span>
                        <span className="modal__role-tag">{dataPortfolio.roleTag6}</span>
                    </div>
                    <div className="modal__collaboration-callout">
                        <p className="paragraph__200--medium">
                            <strong>{dataPortfolio.collaborationTitle}</strong>{' '}
                            {dataPortfolio.collaborationContent}
                        </p>
                    </div>
                </section>

                <section className="affirm-scope affirm-story--titled" aria-labelledby="affirm-scope-title">
                    <header className="affirm-story__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.scopeLabel}
                        </span>
                        <h2
                            id="affirm-scope-title"
                            className="display__100--bold modal__title"
                        >
                            {dataPortfolio.scopeTitle}
                        </h2>
                    </header>
                    <nav className="affirm-scope__grid" aria-label="Affirm case study sections">
                        <a href="#affirm-row">
                            <strong>{dataPortfolio.scope1Title}</strong>
                            <span>{dataPortfolio.scope1Description}</span>
                        </a>
                        <a href="#affirm-plugin">
                            <strong>{dataPortfolio.scope2Title}</strong>
                            <span>{dataPortfolio.scope2Description}</span>
                        </a>
                        <a href="#affirm-merchant">
                            <strong>{dataPortfolio.scope3Title}</strong>
                            <span>{dataPortfolio.scope3Description}</span>
                        </a>
                        <a href="#affirm-supernova">
                            <strong>{dataPortfolio.scope4Title}</strong>
                            <span>{dataPortfolio.scope4Description}</span>
                        </a>
                        <a href="#affirm-refresh">
                            <strong>{dataPortfolio.scope5Title}</strong>
                            <span>{dataPortfolio.scope5Description}</span>
                        </a>
                    </nav>
                </section>

                <section className="affirm-story affirm-story--titled">
                    <header className="affirm-story__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.overviewLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.overviewTitle}
                        </h2>
                    </header>
                    <div className="affirm-story__body">
                        <div className="affirm-story__copy">
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.overviewContent1}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.overviewContent2}
                            </p>
                        </div>
                        <ImageModalZoom src="/images/projects/Affirm/affirm-system-overview-wide.webp">
                            <MediaPlaceholder
                                label={dataPortfolio.overviewMediaLabel as string}
                                description={dataPortfolio.overviewMediaDescription as string}
                                src="/images/projects/Affirm/affirm-system-overview-wide.webp"
                                alt="Affirm production Design System overview"
                            />
                        </ImageModalZoom>
                    </div>
                </section>

                <section
                    id="affirm-row"
                    className="affirm-story affirm-story--titled affirm-row-story"
                >
                    <header className="affirm-story__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.rowLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.rowTitle}
                        </h2>
                    </header>
                    <div className="affirm-story__body affirm-row-story__body">
                        <div className="affirm-story__copy">
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.rowContent1}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.rowContent2}
                            </p>
                            <div className="affirm-row__outcomes">
                                <span>{dataPortfolio.rowProduction1}</span>
                                <span>{dataPortfolio.rowProduction2}</span>
                                <span>{dataPortfolio.rowProduction3}</span>
                                <span>{dataPortfolio.rowProduction4}</span>
                            </div>
                            <p className="paragraph__200--regular affirm-row__exploration">
                                <strong>{dataPortfolio.rowFigmaTitle}:</strong>{' '}
                                {dataPortfolio.rowFigma1} {dataPortfolio.rowFigma2}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.rowLegacyNote}
                            </p>
                        </div>
                        <div className="affirm-row-story__media">
                            <ImageModalZoom src="/images/projects/Affirm/affirm-row-architecture-comparison.webp">
                                <div className="affirm-media-evidence">
                                    <span className="affirm-media-evidence__label">Component audit / Figma architecture</span>
                                    <MediaPlaceholder
                                        label={dataPortfolio.rowMediaLabel as string}
                                        description={dataPortfolio.rowMediaDescription as string}
                                        src="/images/projects/Affirm/affirm-row-architecture-comparison.webp"
                                        alt="Advanced Row component architecture with Standard, Stacked, and Transaction layouts"
                                    />
                                </div>
                            </ImageModalZoom>
                        </div>
                        <p className="paragraph__200--regular affirm-row-story__caption">
                            <strong>Advanced Row — Figma specifications and Storybook implementation</strong>
                            <span> Standard, Stacked, and Transaction layouts, available to feature teams through Storybook.</span>
                        </p>
                    </div>
                </section>

                <section
                    id="affirm-plugin"
                    className="affirm-feature-band affirm-feature-band--wide affirm-feature-band--titled"
                >
                    <header className="affirm-feature-band__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.docsLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.docsTitle}
                        </h2>
                    </header>
                    <div className="affirm-feature-band__body affirm-plugin__body">
                        <div className="affirm-feature-band__copy">
                            <div className="affirm-case-study__documentation-plugin">
                                <p className="paragraph__100--medium modal__paragraph">
                                    {dataPortfolio.docsPluginContent1}
                                </p>
                                <p className="paragraph__100--medium modal__paragraph">
                                    {dataPortfolio.docsPluginContent2}
                                </p>
                                <div className="affirm-plugin__decisions">
                                    <p><strong>Extraction / formatting</strong> Separation of concerns keeps source data independent from document structure.</p>
                                    <p><strong>Trust model</strong> Tab-specific merge behavior and an explicit “Needs documentation” state prevent guessed guidance.</p>
                                </div>
                                <div className="affirm-plugin__status">
                                    <p className="paragraph__200--regular">
                                        <strong>Phase 1 complete:</strong> extraction and formatting work end to end.
                                    </p>
                                    <p className="paragraph__200--regular">
                                        <strong>Phase 2 planned:</strong> implementation cross-checking and conflict detection, not started.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="affirm-plugin__visual">
                            <span className="affirm-media-evidence__label">Phase 1 / Working plugin evidence</span>
                            <div className="affirm-plugin__screenshot">
                                <ImageModalZoom src="/images/projects/Affirm/affirm-documentation-plugin-extraction.webp">
                                    <MediaPlaceholder
                                        label="Documentation plugin extraction"
                                        description="Component extraction, anatomy, variants, and generated documentation"
                                        src="/images/projects/Affirm/affirm-documentation-plugin-extraction.webp"
                                        alt="Documentation-generation plugin extraction and structured output"
                                    />
                                </ImageModalZoom>
                            </div>
                            <div className="affirm-plugin__trust-note">
                                <strong>Needs documentation</strong>
                                <span>Shown when Figma, implementation, or the legacy reference does not verify the guidance.</span>
                            </div>
                            <div className="affirm-plugin__outcome">
                                <strong>59</strong>
                                <span>legacy documents exported and parsed</span>
                            </div>
                            <div className="affirm-plugin__tabs">
                                <strong>4</strong>
                                <span>documentation tabs in the Phase 1 plugin</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    id="affirm-supernova"
                    className="affirm-story affirm-story--reverse affirm-story--titled"
                >
                    <header className="affirm-story__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.supernovaLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.supernovaTitle}
                        </h2>
                    </header>
                    <div className="affirm-story__body affirm-story__body--reverse">
                        <div className="affirm-story__copy">
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.supernovaContent1}
                            </p>
                            <p className="paragraph__200--regular">
                                {dataPortfolio.supernovaOutcome}
                            </p>
                            <div className="affirm-supernova__metrics" aria-label="Library cleanup results">
                                <div><strong>214</strong><span>Raw typography values · Zero base aliases</span></div>
                                <div><strong>129</strong><span>Deprecated tokens removed</span></div>
                                <div><strong>104</strong><span>References remapped</span></div>
                                <div><strong>320 → 191</strong><span>Base library tokens</span></div>
                            </div>
                            <p className="paragraph__200--regular affirm-supernova__ownership">
                                I conducted the audit, identified issues, and prioritized the backlog. The responsible library owners implemented the library cleanup.
                            </p>
                        </div>
                        <div className="affirm-case-study__media-grid affirm-case-study__media-grid--pair">
                            <ImageModalZoom src="/images/projects/Affirm/affirm-supernova-foundation-page.webp">
                                <MediaPlaceholder
                                    label={dataPortfolio.supernovaMediaLabel as string}
                                    description={dataPortfolio.supernovaMediaDescription as string}
                                    src="/images/projects/Affirm/affirm-supernova-foundation-page.webp"
                                    alt="Supernova foundation documentation page"
                                />
                            </ImageModalZoom>
                            <ImageModalZoom src="/images/projects/Affirm/affirm-documentation-token-audit.webp">
                                <MediaPlaceholder
                                    label={dataPortfolio.tokenAuditMediaLabel as string}
                                    description={dataPortfolio.tokenAuditMediaDescription as string}
                                    src="/images/projects/Affirm/affirm-documentation-token-audit.webp"
                                    alt="Foundation token audit and source comparison"
                                />
                            </ImageModalZoom>
                        </div>
                    </div>
                </section>

                <section
                    id="affirm-refresh"
                    className="affirm-feature-band affirm-feature-band--titled"
                >
                    <header className="affirm-feature-band__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.refreshLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.refreshTitle}
                        </h2>
                    </header>
                    <div className="affirm-feature-band__body">
                        <div className="affirm-feature-band__copy">
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.refreshContent1}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.refreshContent2}
                            </p>
                            <div className="affirm-refresh__lifecycle" aria-label="Pull-to-refresh state lifecycle">
                                <span>Resting</span>
                                <span>Pulling</span>
                                <span>Armed</span>
                                <span>Refreshing</span>
                                <span>Completion</span>
                                <span>Resting</span>
                            </div>
                            <p className="paragraph__200--regular affirm-refresh__validation">
                                Validated through Storybook and iOS/Android simulators; implementation remained with engineering.
                            </p>
                        </div>
                        <MediaPlaceholder
                            label={dataPortfolio.refreshMediaLabel as string}
                            description={dataPortfolio.refreshMediaDescription as string}
                            src="/images/projects/Affirm/affirm-pull-to-refresh-prototype.mp4"
                            type="video"
                            aspectRatio="9 / 16"
                            alt="Pull-to-refresh interaction prototype"
                            className="media-placeholder--portrait"
                            autoPlay
                            muted
                            loop
                            controls={false}
                        />
                    </div>
                </section>

                <section
                    id="affirm-merchant"
                    className="affirm-story affirm-story--reverse affirm-story--titled"
                >
                    <header className="affirm-story__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.merchantLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.merchantTitle}
                        </h2>
                    </header>
                    <div className="affirm-story__body affirm-story__body--reverse">
                        <div className="affirm-story__copy">
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.merchantContent1}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.merchantContent2}
                            </p>
                            <p className="paragraph__200--regular">
                                {dataPortfolio.merchantContent3}
                            </p>
                            <p className="paragraph__200--regular">
                                {dataPortfolio.merchantDelivery}
                            </p>
                            <div className="affirm-merchant__outcomes">
                                <span>DS Mode / Any Shape / Create Template</span>
                                <span>8 manual test scenarios completed</span>
                                <span>Selection and data-quality workflows improved</span>
                            </div>
                        </div>
                        <div className="affirm-case-study__media-grid affirm-case-study__media-grid--pair">
                            <MediaPlaceholder
                                label={dataPortfolio.merchantMediaLabel as string}
                                description={dataPortfolio.merchantMediaDescription as string}
                                src="/images/projects/Affirm/affirm-merchant-autofill-workflow.mp4"
                                type="video"
                                alt="Merchant Autofill plugin workflow"
                                controls
                            />
                            <ImageModalZoom src="/images/projects/Affirm/affirm-merchant-autofill-pr.webp">
                                <MediaPlaceholder
                                    label={dataPortfolio.merchantPrMediaLabel as string}
                                    description={dataPortfolio.merchantPrMediaDescription as string}
                                    src="/images/projects/Affirm/affirm-merchant-autofill-pr.webp"
                                    alt="Merchant Autofill pull request screenshot"
                                />
                            </ImageModalZoom>
                        </div>
                    </div>
                </section>

                <section className="affirm-story affirm-story--titled">
                    <header className="affirm-story__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.explorationLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.explorationTitle}
                        </h2>
                    </header>
                    <div className="affirm-story__body">
                        <div className="affirm-story__copy">
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.explorationContent1}
                            </p>
                            <p className="paragraph__200--regular">
                                {dataPortfolio.explorationContent2}
                            </p>
                        </div>
                        <MediaPlaceholder
                            label={dataPortfolio.bottomNavMediaLabel as string}
                            description={dataPortfolio.bottomNavMediaDescription as string}
                            src="/images/projects/Affirm/affirm-bottom-navigation-motion.mp4"
                            type="video"
                            alt="Bottom navigation motion prototype"
                            autoPlay
                            muted
                            loop
                            controls={false}
                        />
                    </div>
                </section>

                <section className="affirm-feature-band affirm-feature-band--collaboration">
                    <div className="affirm-feature-band__copy">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.collaborationSectionLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.collaborationSectionTitle}
                        </h2>
                    </div>
                    <div className="affirm-case-study__collaboration-grid">
                        <article>
                            <h3 className="heading__300--bold">{dataPortfolio.collaborationCard1Title}</h3>
                            <p className="paragraph__100--regular">
                                {dataPortfolio.collaborationCard1Content}
                            </p>
                        </article>
                        <article>
                            <h3 className="heading__300--bold">{dataPortfolio.collaborationCard2Title}</h3>
                            <p className="paragraph__100--regular">
                                {dataPortfolio.collaborationCard2Content}
                            </p>
                        </article>
                        <article>
                            <h3 className="heading__300--bold">{dataPortfolio.collaborationCard3Title}</h3>
                            <p className="paragraph__100--regular">
                                {dataPortfolio.collaborationCard3Content}
                            </p>
                        </article>
                    </div>
                </section>

                <section className="affirm-reflection">
                    <div>
                        <span className="paragraph__300--medium">
                            {dataPortfolio.reflectionLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.reflectionTitle}
                        </h2>
                        <p className="paragraph__100--medium modal__paragraph">
                            {dataPortfolio.reflectionContent}
                        </p>
                    </div>
                </section>
                <article className="modal__text-box">
                    <h2 className="display__200--regular modal__title modal__end__text">
                        {dataPortfolio.thankYou}
                    </h2>
                </article>
            </section>
            ))}
        </Fragment>
    )
}

export default Affirm
