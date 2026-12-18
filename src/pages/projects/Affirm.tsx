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

                <section className="affirm-story affirm-story--reverse affirm-story--titled">
                    <header className="affirm-story__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.rowLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.rowTitle}
                        </h2>
                    </header>
                    <div className="affirm-story__body affirm-story__body--reverse">
                        <div className="affirm-story__copy">
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.rowContent1}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.rowContent2}
                            </p>
                        </div>
                        <ImageModalZoom src="/images/projects/Affirm/affirm-row-architecture-comparison.webp">
                            <MediaPlaceholder
                                label={dataPortfolio.rowMediaLabel as string}
                                description={dataPortfolio.rowMediaDescription as string}
                                src="/images/projects/Affirm/affirm-row-architecture-comparison.webp"
                                alt="Row component architecture and configuration comparison"
                            />
                        </ImageModalZoom>
                    </div>
                </section>

                <section className="affirm-feature-band affirm-feature-band--titled">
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

                <section className="affirm-story affirm-story--reverse affirm-story--titled">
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
                        </div>
                        <MediaPlaceholder
                            label={dataPortfolio.merchantMediaLabel as string}
                            description={dataPortfolio.merchantMediaDescription as string}
                            src="/images/projects/Affirm/affirm-merchant-autofill-workflow.mp4"
                            type="video"
                            alt="Merchant Autofill plugin workflow"
                            controls
                        />
                    </div>
                </section>

                <section className="affirm-feature-band affirm-feature-band--wide affirm-feature-band--titled">
                    <header className="affirm-feature-band__header">
                        <span className="paragraph__300--medium">
                            {dataPortfolio.docsLabel}
                        </span>
                        <h2 className="display__100--bold modal__title">
                            {dataPortfolio.docsTitle}
                        </h2>
                    </header>
                    <div className="affirm-feature-band__body">
                        <div className="affirm-feature-band__copy">
                            <div className="affirm-case-study__documentation-migration">
                            <span className="paragraph__300--medium">
                                {dataPortfolio.docsMigrationLabel}
                            </span>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.docsContent1}
                            </p>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.docsContent2}
                            </p>
                            </div>
                            <div className="affirm-case-study__documentation-plugin">
                                <span className="paragraph__300--medium">
                                    {dataPortfolio.docsPluginLabel}
                                </span>
                                <h3 className="heading__300--bold">
                                    {dataPortfolio.docsPluginTitle}
                                </h3>
                                <p className="paragraph__100--medium modal__paragraph">
                                    {dataPortfolio.docsPluginContent1}
                                </p>
                                <p className="paragraph__100--medium modal__paragraph">
                                    {dataPortfolio.docsPluginContent2}
                                </p>
                                <p className="paragraph__200--regular">
                                    {dataPortfolio.docsPluginStatus}
                                </p>
                            </div>
                        </div>
                        <div className="affirm-case-study__media-grid">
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
                            <ImageModalZoom src="/images/projects/Affirm/affirm-documentation-plugin-extraction.webp">
                                <MediaPlaceholder
                                    label="Documentation plugin extraction"
                                    description="Component extraction, anatomy, variants, and generated documentation"
                                    src="/images/projects/Affirm/affirm-documentation-plugin-extraction.webp"
                                    alt="Documentation-generation plugin extraction and structured output"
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
