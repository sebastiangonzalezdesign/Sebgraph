import React, { useState, useEffect } from 'react'
import { Hub as HubDS } from '../../dataPortfolio'
import BackButton from '../../components/BackButton'
import ImageModalZoom from '../../components/ImageModalZoom'
import SEO from '../../components/SEO'
import { seoConfig } from '../../seoConfig'

const Hub = () => {
    const [dataPortfolio] = useState(HubDS)
    // Example condition: Check if the page is password-protected or private
    const isPrivatePage = true

    useEffect(() => {
        // Clear the localStorage after the user accesses the page
        localStorage.removeItem('projectAccess')
    }, [])

    // Dynamically import shared project styles to reduce critical CSS in prerender
    useEffect(() => {
        import('./ProjectStyles.scss')
    }, [])

    return (
        <>
            <SEO {...seoConfig.hub} />
            {dataPortfolio.map((dataPortfolio) => (
                /* CONTAINER */
                <section key={dataPortfolio.id} className="modal__container">
                    <BackButton />
                    {/* Section porfolio header */}
                    <div className="modal__header modal__header-hub">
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

                    {/* <!-- Section project info --> */}
                    <section className="modal__project-info">
                        <article className="project-info__container">
                            <img
                                className="project-info__img"
                                src="https://sebastiangonzalez.design/images/projects/hub/project-hub.webp"
                                loading="lazy"
                                width={1000}
                                height={360}
                                alt="Hub mobile application and Design System project overview"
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
                                Theme Architecture
                            </span>
                            <span className="modal__role-tag">
                                Figma Migration
                            </span>
                            <span className="modal__role-tag">Foundations</span>
                        </div>
                        <p
                            className="paragraph__100--bold"
                            style={{ marginBottom: '1rem' }}
                        >
                            Focus: Audited an established Design System and
                            reorganized its foundations, tokens and component
                            migration model for the proposed product direction.
                        </p>
                        <div className="modal__collaboration-callout">
                            <p className="paragraph__200--medium">
                                <strong>Engineering Partnership:</strong>{' '}
                                Collaborated with developers on design
                                specifications and implementation validation.
                                Component and platform migrations remained
                                ongoing and have not been represented as
                                complete production outcomes.
                            </p>
                        </div>
                    </section>

                    {/* <!-- Section define --> */}
                    <section className="modal__define__box">
                        <article className="modal__main-text-box">
                            <h1 className="display__100--bold modal__title">
                                {dataPortfolio.titleIntroduction}
                            </h1>
                            <p className="paragraph__100--medium modal__paragraph">
                                {dataPortfolio.contentIntroduction}
                            </p>
                        </article>
                        <article className="modal__define__boxes">
                            <div
                                className="modal__define__box-goals"
                                style={{ width: '100%' }}
                            >
                                <h3 className="heading__300--bold ">
                                    {dataPortfolio.findingsTitle}
                                </h3>
                                <ol className="modal__define__goal-list">
                                    <li className="paragraph__200--regular modal__define__goal-item">
                                        {dataPortfolio.finding1}
                                    </li>
                                    <li className="paragraph__200--regular modal__define__goal-item">
                                        {dataPortfolio.finding2}
                                    </li>
                                    <li className="paragraph__200--regular modal__define__goal-item">
                                        {dataPortfolio.finding3}
                                    </li>
                                    <li className="paragraph__200--regular modal__define__goal-item">
                                        {dataPortfolio.finding4}
                                    </li>
                                </ol>
                            </div>
                        </article>
                    </section>

                    {/* Section What I did */}
                    <section className="modal__template hub-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                02 — Auditing the request and handoff workflow
                            </h1>
                            <p className="paragraph__100--regular modal__paragraph">
                                I reviewed the established component request
                                process and documented how designers, the Design
                                System team and developers moved a component from
                                review to implementation. The goal was to make
                                ownership and handoff steps explicit without
                                implying that engineering work belonged entirely
                                to design.
                            </p>
                        </article>
                        <ImageModalZoom src="https://sebastiangonzalez.design/images/projects/hub/process.webp">
                            <picture className="modal__img-container">
                                <source
                                    srcSet="https://sebastiangonzalez.design/images/projects/hub/process.webp"
                                    media="(max-width:900px)"
                                />
                                <img
                                    className="modal__img-complete"
                                    src="https://sebastiangonzalez.design/images/projects/hub/process.webp"
                                    loading="lazy"
                                    width={1920}
                                    height={1080}
                                    alt="Hub component request and handoff workflow diagram"
                                />
                            </picture>
                        </ImageModalZoom>
                        <p className="paragraph__200--regular modal__text hub-case-study__caption">
                            <strong>Workflow evidence:</strong> this diagram
                            clarifies component review, approval and handoff
                            responsibilities across the Design System and
                            development teams.
                        </p>
                    </section>

                    {/* Interface Inventory */}
                    <section className="modal__template hub-case-study__template">
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.inventoryTitle}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.inventoryDescription}
                            </p>
                        </article>
                        <ImageModalZoom src="https://sebastiangonzalez.design/images/projects/hub/inventory.webp">
                            <picture className="modal__img-container mb-20">
                                <source
                                    srcSet="https://sebastiangonzalez.design/images/projects/hub/inventory.webp"
                                    media="(max-width:900px)"
                                />
                                <img
                                    className="modal__img-complete"
                                    src="https://sebastiangonzalez.design/images/projects/hub/inventory.webp"
                                    loading="lazy"
                                    width={1920}
                                    height={1080}
                                    alt="Hub interface inventory showing inconsistent current color and typography styles"
                                />
                            </picture>
                        </ImageModalZoom>
                        <p className="paragraph__200--regular modal__text hub-case-study__caption">
                            <strong>Audit evidence:</strong> recurring interface
                            styles and component examples reveal the scope of
                            the consolidation required.
                        </p>
                    </section>

                    {/* Theme Implementation */}
                    <section className="modal__template hub-case-study__template">
                        <article className="mb-20 modal__main-text-box">
                            <h1 className="display__100--bold modal__title modal__main-text-box">
                                {dataPortfolio.whatIDidTitle}
                            </h1>
                            <p className="paragraph__100--regular modal__paragraph">
                                {dataPortfolio.whatIDidDescription}
                            </p>
                        </article>
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.themeImplementationyTitle}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.themeImplementationyDescription}
                            </p>
                        </article>
                        <div
                            className="hub-token-architecture"
                            aria-label="Primitive, semantic and component token architecture"
                        >
                            <article>
                                <span>01</span>
                                <h3 className="heading__200--bold">
                                    {dataPortfolio.primitiveTitle}
                                </h3>
                                <p className="paragraph__100--medium">
                                    {dataPortfolio.primitiveDescription}
                                </p>
                            </article>
                            <article>
                                <span>02</span>
                                <h3 className="heading__200--bold">
                                    {dataPortfolio.semanticTitle}
                                </h3>
                                <p className="paragraph__100--medium">
                                    {dataPortfolio.semanticDescription}
                                </p>
                            </article>
                            <article>
                                <span>03</span>
                                <h3 className="heading__200--bold">
                                    {dataPortfolio.themeTokenTitle}
                                </h3>
                                <p className="paragraph__100--medium">
                                    {dataPortfolio.themeTokenDescription}
                                </p>
                            </article>
                            <article>
                                <span>04</span>
                                <h3 className="heading__200--bold">
                                    {dataPortfolio.componentTokenTitle}
                                </h3>
                                <p className="paragraph__100--medium">
                                    {dataPortfolio.componentTokenDescription}
                                </p>
                            </article>
                        </div>
                        <p className="paragraph__200--regular hub-case-study__architecture-path">
                            Primitive values <span aria-hidden="true">→</span>{' '}
                            Semantic meaning <span aria-hidden="true">→</span>{' '}
                            Theme configuration <span aria-hidden="true">→</span>{' '}
                            Component application
                        </p>

                        {/* Foundations */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.foundationsTitle}
                            </h3>
                            <p className="paragraph__100--medium ">
                                {dataPortfolio.foundationsDescription}
                            </p>
                        </article>
                        <ImageModalZoom src="https://sebastiangonzalez.design/images/projects/hub/foundations.webp">
                            <picture className="modal__img-container mb-20">
                                <source
                                    srcSet="https://sebastiangonzalez.design/images/projects/hub/foundations.webp"
                                    media="(max-width:900px)"
                                />
                                <img
                                    className="modal__img-complete"
                                    src="https://sebastiangonzalez.design/images/projects/hub/foundations.webp"
                                    loading="lazy"
                                    width={1920}
                                    height={1080}
                                    alt="Hub restructured foundation guide for colors, typography and interface styles"
                                />
                            </picture>
                        </ImageModalZoom>

                        {/* Tokens */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.tokensTitle}
                            </h3>
                            <p className="paragraph__100--medium ">
                                {dataPortfolio.tokensDescription}
                            </p>
                        </article>

                        <ImageModalZoom src="https://sebastiangonzalez.design/images/projects/hub/tokens.webp">
                            <picture className="modal__img-container mb-20">
                                <source
                                    srcSet="https://sebastiangonzalez.design/images/projects/hub/tokens.webp"
                                    media="(max-width:900px)"
                                />
                                <img
                                    className="modal__img-complete"
                                    src="https://sebastiangonzalez.design/images/projects/hub/tokens.webp"
                                    loading="lazy"
                                    width={1920}
                                    height={1080}
                                    alt="Hub primitive and semantic token architecture with color and typography examples"
                                />
                            </picture>
                        </ImageModalZoom>

                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.migrationTitle}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.migrationDescription}
                            </p>
                        </article>
                        <div
                            className="hub-library-migration"
                            aria-label="Parallel Figma library migration strategy"
                        >
                            <div className="hub-library-migration__libraries">
                                <article className="hub-library-migration__legacy">
                                    <span>Legacy library</span>
                                    <h3 className="heading__200--bold">
                                        Preserved independently
                                    </h3>
                                    <p className="paragraph__100--medium">
                                        Existing components and dependencies remained
                                        intact and continued to support active product
                                        design files.
                                    </p>
                                </article>
                                <span
                                    className="hub-library-migration__arrow"
                                    aria-hidden="true"
                                >
                                    →
                                </span>
                                <article className="hub-library-migration__new">
                                    <span>New library</span>
                                    <h3 className="heading__200--bold">
                                        Independent migration target
                                    </h3>
                                    <p className="paragraph__100--medium">
                                        Rebuilt foundations, semantic tokens and updated
                                        components evolved in a separate library for
                                        controlled review and progressive adoption.
                                    </p>
                                </article>
                            </div>
                            <p className="paragraph__200--regular hub-library-migration__direction">
                                <strong>Long-term direction:</strong> progressively
                                adopt the new library, then deprecate the old library
                                once the migration is complete.
                            </p>
                        </div>

                        {/* Components */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                06 — Component and product migration
                            </h3>
                            <p className="paragraph__100--medium ">
                                {dataPortfolio.componentsDescription}
                            </p>
                        </article>

                        <ImageModalZoom src="https://sebastiangonzalez.design/images/projects/hub/components.webp">
                            <picture className="modal__img-container mb-20">
                                <source
                                    srcSet="https://sebastiangonzalez.design/images/projects/hub/components.webp"
                                    media="(max-width:900px)"
                                />
                                <img
                                    className="modal__img-complete"
                                    src="https://sebastiangonzalez.design/images/projects/hub/components.webp"
                                    loading="lazy"
                                    width={1920}
                                    height={1080}
                                    alt="Old and new Hub Figma component libraries with their migration and handoff pages"
                                />
                            </picture>
                        </ImageModalZoom>
                        <p className="paragraph__200--regular modal__text hub-case-study__caption">
                            <strong>Migration approach:</strong> the legacy and
                            new libraries were separated while the new library
                            became the independent target for updated
                            foundations and components.
                        </p>

                        {/* Pages */}
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.pagesTitle}
                            </h3>
                            <p className="paragraph__100--medium ">
                                {dataPortfolio.pagesDescription}
                            </p>
                        </article>

                        <ImageModalZoom src="https://sebastiangonzalez.design/images/projects/hub/pages.webp">
                            <picture className="modal__img-container mb-20">
                                <source
                                    srcSet="https://sebastiangonzalez.design/images/projects/hub/pages.webp"
                                    media="(max-width:900px)"
                                />
                                <img
                                    className="modal__img-complete"
                                    src="https://sebastiangonzalez.design/images/projects/hub/pages.webp"
                                    loading="lazy"
                                    width={1920}
                                    height={1080}
                                    alt="Hub product screens migrated to the new light and dark component styles"
                                />
                            </picture>
                        </ImageModalZoom>
                        <p className="paragraph__200--regular modal__text hub-case-study__caption">
                            <strong>Design migration evidence:</strong> existing
                            product screens were updated using the new
                            components. This is design-side Figma work, not a
                            verified completed code migration.
                        </p>
                        <article className="modal__secondary-text-box">
                            <h3 className="heading__100--bold modal__subtitle">
                                {dataPortfolio.governanceTitle}
                            </h3>
                            <p className="paragraph__100--medium modal__text">
                                {dataPortfolio.governanceDescription}
                            </p>
                        </article>
                    </section>

                    {/* <!-- Results --> */}
                    <section className="modal__other-projects modal__end hub-case-study__outcome">
                        <article className="modal__secondary-text-box">
                            <h3 className="display__100--bold modal__subtitle">
                                {dataPortfolio.resultsTitle}
                            </h3>
                            <ul className="hub-case-study__outcome-list">
                                <li className="mt-20">
                                    {dataPortfolio.resultsBullet1}
                                </li>
                                <li>{dataPortfolio.resultsBullet2}</li>
                                <li>{dataPortfolio.resultsBullet3}</li>
                                <li>{dataPortfolio.resultsBullet4}</li>
                            </ul>
                        </article>

                        {/* System Outcomes */}
                        <div className="modal__impact-highlight">
                            <h4
                                className="heading__200--bold"
                                style={{ marginBottom: '1rem' }}
                            >
                                Completed work
                            </h4>
                            <p
                                className="paragraph__200--medium"
                                style={{ marginBottom: '1rem' }}
                            >
                                The work established a more structured
                                foundation, a migration target for components,
                                and a clearer design-side workflow. The Figma
                                library and product screens were updated as part
                                of the design migration.
                            </p>
                            <h4
                                className="heading__200--bold"
                                style={{ marginBottom: '0.75rem' }}
                            >
                                Implementation status
                            </h4>
                            <p className="paragraph__200--medium">
                                Some foundation migrations had started in code,
                                but components and platform-specific work remained
                                incomplete. The project should not be presented
                                as full platform parity or production adoption.
                            </p>
                        </div>

                        <article className="modal__text-box">
                            <h2 className="display__200--regular modal__title modal__end__text">
                                Thank you
                            </h2>
                        </article>
                    </section>
                </section>
            ))}
        </>
    )
}

export default Hub
