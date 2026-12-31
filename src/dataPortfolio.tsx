// Structure data of a project content
export type ProjectContent = {
    id: number
    [key: string]: string | number
}

export const Solve: ProjectContent[] = [
    {
        id: 1,
        key: 'solve',
        headTitle: 'Solve for Tomorrow Website',
        roleTitle: 'Role:',
        role: 'UI Design',
        dateTitle: 'Date:',
        date: '2021',
        companyTitle: 'Company:',
        company: 'Samsung Colombia',

        subtitleResume: 'Website',
        titleResume: 'Context',
        contentResume:
            'Solve For Tomorrow is a global Samsung initiative that rewards the new ideas which change the communities, this contest is focused to students and their teachers looking for innovation and creativity with new projects.',

        titleIntroduction: 'Project intro',
        contentIntroduction:
            'To understand the multiple ideas and projects we started reviewing previous contests and the possible interests of the students and teachers to show  their creations and how can impact in the community.',

        goalsTitle: 'Project Goals',
        goal1: 'Develop a website that invite the students to present their own projects.',
        goal2: 'Communicate clearly to students and teachers how the contest works.',
        goal3: 'Provide useful information and tools for a successful production of their projects.',
        goal4: ' Clarify all doubts about the contest',

        customerTitle: 'Customer Mindsets',
        user1Title:
            'Students | “A good opportunity to show to world our project.”',
        user1Content:
            'We have good ideas for innovate with projects and we want to present them for move and change our communities.',
        user2Title:
            'Teachers | “There are great ideas everywhere in the country”',
        user2Content:
            'This is a great opportunity to show how the education everywhere in the country is able to change the present and future of the kids with the creativity.',

        ideateTitle: 'Ideate',
        ideateContent:
            'With the ux team research, I identified some key points to transform them in an attractive interface that allows the users, in this case students of schools and teachers to find easily the tools to register their proposals and provide them with information in the best way.',

        title2: 'User persona',

        title3: 'Empathy map',

        title4: 'User Flow',

        title5: 'Wireframes',
        midFidelityTitle: 'Mid Fidelity',
        highFidelityTitle: 'High fidelity',

        title6: 'Moodboard',
        moodboardContent:
            'In order to define the visual design we develop a moodboard that evoke innovation and calm in a learning environment.',

        title7: 'Style guide',
        styleContent:
            'With this style guide I defined some visual foundations that will help to develop the design system of the platform, providing consistency to all elements.',
        brandTitle: 'Brand',
        brandContent:
            'Solve For Tomorrow is a global Samsung brand that support the education community inviting kids around the world to present their ideas that change communities, the use of the brand maintain the Samsung guidelines with the only use of the official font and with the brand values we started to define the landing DNA.',

        colorsTitle: 'Colors',
        colorsContent:
            'The definition of the scheme colors was based on the requirements to difference the contest with other regional countries, is required use the flag colors but with different contrast and use of gradations that allow to difference sections and actions in the interface.',

        tipographyTitle: 'Tipography',
        tipographyContent:
            'The type scale is defined with the official Samsung font Sharp for titles and for content text Samsung One, the font provide the consistency of Samsung such a main brand and maintain the hierarchy with sections and actions. ',

        imageryTitle: 'Imagery & illustrations',
        imageryContent:
            'The imagery and use of illustrations provide the user in this case kids an attractive interface that allow to interact with the elements and provide motion with the information, also the creation of this world which each idea of the characters could be the idea of the competitors.',

        componentsTitle: 'Components Library',
        componentsContent:
            'The creation of a components library allowed us to define elements that  facilitated the communication with development team and the delivery of assets, in this way the visual aspects of the interface could be consistent with the porpuse, for this reason I create the assets with atomic design methodology.',

        title8: 'Animations',
        animationsContent:
            'The use of simple animations regarding with the illustrations provide the interface value knowing the target group of this project, in this case the animations were developed with svg using the Lottie library and supporting the performance of the site with the small size of the assets.',

        title9: 'Final design',
        finalContent:
            'Finally we presented a responsive site with all requirements considering both the brand and the users of the contest, following I going to explain the relevant sections and how them works.',

        formTitle: 'Form',
        formContent:
            'We analysed the needed data and categorize it in a stepper that allows the user check all required information and I used components that help the user to complete successfully the process. ',

        previousTitle: 'Previous versions',
        previousContent:
            'On this section we displayed videos of the latest winners of the contest that allows to inspire the students that want to register and send their own proposals.',

        resourcesTitle: 'Resources',
        resourcesContent:
            'The resources section allows the students to see video capsules with tips and information to create a better project quality.',
    },
]

export const AV: ProjectContent[] = [
    {
        id: 2,
        key: 'av',
        headTitle: 'AV Expert APP',
        roleTitle: 'Role:',
        role: 'UI Design',
        dateTitle: 'Date:',
        date: '2020',
        companyTitle: 'Company:',
        company: 'Samsung Colombia',

        subtitleResume: 'APP',
        titleResume: 'Context',
        contentResume:
            'Samsung promoters face challenges accessing quick, reliable information about audio and video products, affecting their ability to assist customers effectively. AV Expert was designed to equip promoters with immediate access to product details, tips, and tech specifications, streamlining their sales process and improving customer communication.',

        titleOverview: ' Project Overview',
        contentOverview:
            'In early discussions with promoters, we uncovered their need for a tool that could simplify product details, technical specs, and sales tips at their fingertips. Based on these insights, we set goals to develop a tool that empowers promoters with the following:',

        goalsTitle: 'Project Goals',
        goal1: 'Equip Samsung promoters with an intuitive app for seamless sales support.',
        goal2: 'Organize and display technical product information and updates.',
        goal3: 'Provide tips to reinforce confident customer interactions and pitches.',

        customerTitle: 'Promoter Needs',
        user1Title: 'New promoters | I want to learn about products quickly.',
        user1Content:
            'Newer promoters often rely on colleagues for product knowledge but desired a more accessible, reliable tool to reference technical details.',
        user2Title:
            'Experimented promoters | An easy digital reference would be invaluable.',
        user2Content:
            'Experienced promoters found traditional printed guides unwieldy and wanted an easily searchable digital resource.',

        ideateTitle: 'Ideation and Key Insights',
        ideateContent:
            'Collaborating with the UX team, we used user journeys, empathy mapping, and interviews to uncover essential promoter needs, shaping our solution to enhance product clarity, provide keyword accessibility for technical terms, and create an intuitive navigation system for swift product searches.',

        visualTitle: 'Visual and Design System',
        visualDescription:
            'The final Android app enables promoters to instantly access all AV product information they need for efficient, informed sales conversations. Feedback indicates the app has become a trusted resource for promoters to improve their sales pitches and customer support.',
        wireframesTitle: 'Visualizing the Journey',
        wireframesDescription:
            'In this phase, we crafted wireframes to map out the app’s flow and user interactions, prioritizing an intuitive layout to support promoters in quick and informed customer engagements. The prototypes provided a foundation to test navigation and feature accessibility, gathering feedback that refined the design.',

        styleTitle: 'Ensuring Consistency and Brand Alignment',
        styleContent:
            'A design system was developed based on brand values, with a dark color scheme and gold accents representing the premium AV category. We defined a cohesive typography scale and built a component library to streamline collaboration with developers and ensure consistency across the interface, ultimately enhancing usability and alignment with the AV Expert brand.',
        brandTitle: 'Brand',
        brandContent:
            'AV Expert is a brand created for the digital solution for the promoters, the brand turns in an expert platform that contains all technology features in audio and video products.',

        colorsTitle: 'Colors',
        colorsContent:
            'The definition of the scheme colors was based in the current lineup for this category products, the dark mode theme is important also to transmit the quality and sobriety of the new line and design of products.',

        typographyTitle: 'Typography',
        typographyContent:
            'The type scale is defined with the official Samsung font Sharp for titles and for content text Samsung One, the font provide the consistency and maintain the hierarchy with sections and actions. ',

        imageryTitle: 'Imagery & illustrations',
        imageryContent:
            'The imagery and use of illustrations were defined by the product library and needs of the user to reference searching for features and all characteristics around the brand portfolio, all requirements in a same space like a resource in the sales time.',

        componentsTitle: 'Components Library',
        componentsContent:
            'The creation of a components library allowed us to define elements that  facilitated the communication with development team and the delivery of assets, in this way the visual aspects of the interface could be consistent with the porpuse, for this reason I create the assets with atomic design methodology.',

        title8: 'Animations',
        animationsContent:
            'The animations with icons provide feedback to users about a current action or state, in this case the animations were used to empty states and success or error tasks.',

        featuresTitle: 'Core Features',

        title9: 'Final design',
        finalContent:
            'Finally we presented an Android App that meet the requirements and is an useful referent for all promoters in the sales time.',

        keywordsTitle: 'Keywords Feature',
        keywordsContent:
            'Concise explanations of technical terms, allowing promoters to understand and communicate product details confidently.',

        advancedTitle: 'Advanced Search Feature',
        advancedContent:
            'A streamlined search experience categorizes keywords by product, family, and category, allowing rapid access to information.',

        productTitle: 'Product Library Feature',
        productContent:
            'A digital product database organized for quick lookups, including images, SKUs, and technical specs.',
        finalDesignTitle: 'Final Design and Impact',
        finalDesignDescription:
            'The final Android app enables promoters to instantly access all AV product information they need for efficient, informed sales conversations. Feedback indicates the app has become a trusted resource for promoters to improve their sales pitches and customer support.',
    },
]

export const Essilor: ProjectContent[] = [
    {
        id: 3,
        key: 'essilor',
        headTitle: 'Essilor APP',
        roleTitle: 'Role:',
        role: 'UI Design',
        dateTitle: 'Date:',
        date: '2020',
        companyTitle: 'Company:',
        company: 'Cheil Colombia',

        subtitleResume: 'APP',
        titleResume: 'Loyalty APP',
        contentResume:
            'Essilor application is a proposal for the brand that allow the people involved in the commercial process of the company, for example: optical shops, optometrist and promoters have a good option to earn benefits through their sales.',

        titleIntroduction: 'Project intro',
        contentIntroduction:
            'The first stage in the planning of the app was to understand well the different roles in the process and identify the possible needs and interests of each person, through this research it was possible to find the following insights:',

        goalsTitle: 'Project Goals',
        goal1: 'Propose a new digital product of loyalty with the Essilor brand.',
        goal2: 'Develop an useful interface for the commercial process roles.',
        goal3: 'Create a system to redeem their monthly benefits.',
        goal4: 'Design an interface consistent with the brand and with friendly visuals and with microinteractions.',

        customerTitle: 'Customer Mindsets',
        user1Title:
            'Optical shops managers | “A digital interface of benefits would allow to grow the business.',
        user1Content:
            'we are thinking on a digital tool for our workers benefits, that would be a solution and a good way to motivate them.',
        user2Title:
            'Promoters | “It would be great if we can earn benefits with our work”',
        user2Content:
            'The benefits increases the motivation and allow us a healthy competence.',

        ideateTitle: 'Ideate',
        ideateContent:
            'With the research results of the UX team, I identified important information that allowed me to create a basic structure of the app that work for all profiles.',

        title2: 'Empathy map',

        title5: 'Wireframes',
        midFidelityTitle: 'Mid Fidelity',
        highFidelityTitle: 'High fidelity',

        title7: 'Style guide',
        styleContent:
            'For the design system, I was based on brand values and developed a colour palette that identified the Essilor brand and optical shops environments with a light pattern, the colours were used to provide a  differentiation for each profile, also I defined a type scale with the official fonts of Essilor, and used a component library that allow to solve tasks easily.',
        brandTitle: 'Brand',
        brandContent:
            'Essilor is a global ophthalmology brand that provide solid solutions in its field, the brand values meet the different goals of the company and look for improved through their digital tools.',

        colorsTitle: 'Colors',
        colorsContent:
            'The definition of the scheme colors was based in the current lineup for this category products, the dark mode theme is important also to transmit the quality and sobriety of the new line and design of products.',

        typographyTitle: 'Typography',
        typographyContent:
            'The type scale is defined with the official Essilor fonts Akhand sans for titles or highlighted texts and Noto sans for body text and content.',

        imageryTitle: 'Imagery & illustrations',
        imageryContent:
            'The imagery and use of illustrations were defined by the goal to represent a platform of redeem and benefits to all participants around the work process for this reason the visual elements respond to with friendly and illustrative characters.',

        componentsTitle: 'Components Library',
        componentsContent:
            'The creation of a components library allowed us to define elements that  facilitated the communication with development team and the delivery of assets, in this way the visual aspects of the interface could be consistent with the porpuse, for this reason I create the assets with atomic design methodology.',

        title9: 'Final design',
        finalContent:
            'Finally we presented an Application that solve the primary goal that is promote the space where the participants in this visual care process obtains benefits and learn more about their work.',

        scanTitle: 'Scan code',
        scanContent:
            'We think on an easy way to check and register new points for each sale, for this reason we use the code scan component that allows to speed up the process and at the same time control the sales of the products.',

        redeemTitle: 'Redeem the points',
        redeemContent:
            'To redeem the points for products we displayed a catalogue with category tabs, based on the points the user is able to change the quantity of products that they want.',
    },
]

export const Landing: ProjectContent[] = [
    {
        id: 4,
        key: 'Landing',
        headTitle: 'Samsung Landing S21',
        roleTitle: 'Role:',
        role: 'UI Design',
        dateTitle: 'Date:',
        date: '2021',
        companyTitle: 'Company:',
        company: 'Cheil Colombia',

        subtitleResume: 'Landing page',
        titleResume: 'S21 launching',
        contentResume:
            'The S21 landing page was made for the launching of the device and allows to inform about its features and have a 360 view of the phone.',

        titleIntroduction: 'Project intro',
        contentIntroduction:
            'The requirement asked for a site that allows the user have all new features of the launching and have detailed information of the functionalities.',

        goalsTitle: 'Project Goals',
        goal1: 'Inform all new features of the phone in a landing page.',
        goal2: 'To develop an interface that follow the samsung brand guidelines.',
        goal3: 'Create a 360 experience for the launching models and the possibility to compare them.',

        customerTitle: 'Customer Mindsets',
        user1Title:
            'Samsung managers | “Is important communicate the features of the product.”',
        user1Content:
            'We are thinking in a landing site that follows all requirement of the brand and inform specific features before the launching.',
        user2Title: 'Customers | “What is new regard to S21 ”',
        user2Content:
            'We would like to know about all features and models of this phone, how much is it and what about offers.',

        title5: 'Wireframes',
        midFidelityTitle: 'Mid Fidelity',
        highFidelityTitle: 'High fidelity',

        title7: 'Style guide',
        styleContent:
            'For the visual structure I used the official elements of the samsung brand and applied the basic colour palette and the official font for titles and body text, designing the site through modules. ',
        brandTitle: 'Brand',
        brandContent:
            'Samsung as a important tech brand worldwide look for consistency and adaptation that communicate the brand values and essence.',

        colorsTitle: 'Colors',
        colorsContent:
            'The definition of the scheme colors was based in the primary and illustrative colors of the brand, mainly the use of black white and principal blue building by modules and dividing the sections.',

        tipographyTitle: 'Tipography',
        tipographyContent:
            'The type scale is defined with the official Samsung font Sharp for titles and for content text Samsung One, the font provide the consistency and maintain the hierarchy with sections and actions. ',

        imageryTitle: 'Imagery',
        imageryContent:
            'The imagery takes resources of the product with high quality pics that allow to center the attention in the features that are communicating in each section.',

        componentsTitle: 'Components Library',
        componentsContent:
            'The structure of this landing page follow the global Samsung guides and the local .com site, we create an structure were the user find easily the detailed information of each feature.',

        title9: 'Final design',
        finalContent:
            'Finally we presented a landing page that meet the requirements to communicate the new release and provide information of the phone features.',

        specificationsTitle: 'Specifications',
        specificationsContent:
            'The structure of this landing page follow the global Samsung guides and the local .com site, we create an structure were the user find easily the detailed information of each feature.',

        viewTitle: '360 view',
        viewContent:
            'At this section I proposed tabs with the models and a call to action that open a popup with the 360 experience that allows the user to move freely the phone.',

        compareTitle: 'Compare models',
        compareContent:
            'At this part the user is able to open a popup that display the relevant information of the all devices at the same time.',
    },
]

export const Aleph: ProjectContent[] = [
    {
        id: 5,
        key: 'Aleph',
        headTitle: 'Aleph Design System',
        roleTitle: 'Role:',
        role: 'UI Design & Design Systems',
        dateTitle: 'Date:',
        date: '2022',
        companyTitle: 'Company:',
        company: 'Globant',

        subtitleResume: 'Design System',
        titleResume: 'Geospatial Imagery Platform',
        contentResume:
            'Aleph was an existing geospatial software platform developed by Satellogic. I contributed to improving the product experience through a proposed new visual direction and a reorganized Design System.',
        contentResume2:
            'My work focused on reorganizing foundations, organizing the component library and preparing design specifications for collaboration with developers.',

        titleChallenge: 'Existing Product Challenges',
        challengeDescription:
            'The existing platform combined map-based exploration with filtering, purchasing, order tracking and imagery workflows. These areas needed a more consistent visual and interaction foundation without losing the flexibility required by a complex enterprise product.',
        challengeDescription2:
            'The project used the existing experience as the starting point. The challenge was to reorganize what was already in place and propose a clearer system for the next design direction.',

        goalTitle: 'Project focus',
        goal1: 'Reorganize the visual foundations for the proposed direction.',
        goal2: 'Structure components around recurring product patterns.',
        goal3: 'Clarify specifications for cross-functional collaboration.',
        goal4: 'Create a more consistent basis for complex geospatial interactions.',
        journeyTitle: 'Design System Organization',
        journeyDescription:
            'The work connected system-level decisions with real product surfaces. Foundations informed the component library, and the components had to support the filters, timelines and control patterns used within the platform.',

        insightsTitle: 'Interface Audit',
        insightsDescription:
            'The audit examined existing screens and repeated interface patterns across the platform. The goal was to understand where visual treatment and component structures differed before reorganizing the system.',
        findingsTitle: 'Findings',
        finding1:
            'The existing interface combined map exploration, filters and purchase workflows that needed a more organized visual hierarchy.',
        finding2:
            'Foundations needed to be reorganized to support color, typography, spacing, elevation and grids across both dense controls and map-centered surfaces.',
        finding3:
            'Recurring components and patterns needed clearer states and specifications to support more consistent product-level use.',
        ideationTitle: 'Foundations for the Proposed Direction',
        ideationDescription:
            'I reorganized the foundations around color, typography, spacing, elevation and grids. The work established a structured basis for components and made the proposed visual direction easier to apply across dense interfaces and geospatial map views.',
        conceptToRealityTitle: 'Architecture to Components',
        conceptToRealityDescription:
            'The structure progressed from foundations to reusable components and, finally, product-specific patterns. This hierarchy kept the proposed visual direction grounded in real map, filter and purchase workflows.',

        componentsTitle: 'Components',
        componentsDescription:
            'The library was organized across foundational elements, basic controls and more complex product patterns. Examples include forms, status information, filters, order details, alerts and map-related controls.',
        resultsTitle: 'Outcome and Limitations',
        resultsDescription:
            'The project delivered a reorganized foundation, an organized component library and design specifications for the proposed experience. Developer collaboration focused on alignment and handoff readiness.',
        strongBullet1: 'Completed',
        contentBullet1:
            'Foundation, component and interaction specifications were prepared as design deliverables.',
        strongBullet2: 'Collaborative handoff',
        contentBullet2:
            'Implementation was planned and the design work was prepared to move into development through direct developer collaboration.',
        contentBullet3:
            'Implementation continued after my involvement, so a verified product release or adoption outcome cannot be confirmed from the available evidence.',
        reflectionsTile: 'Reflection',
        reflectionsDescription:
            'The project showed that complex interface systems require decisions across foundations, component structures and product interactions—not only visual standardization.',
    },
]

export const Hub: ProjectContent[] = [
    {
        id: 6,
        key: 'hub',
        headTitle: 'Hub Design System',
        roleTitle: 'Role:',
        role: 'Design System Designer',
        dateTitle: 'Date:',
        date: '2024',
        companyTitle: 'Company:',
        company: 'Globant',

        subtitleResume: 'Design System',
        titleResume: 'Hub',
        contentResume:
            'Hub is a mobile application designed to organize various activities and services related to a cruise itinerary, supporting both pre-cruise planning and onboard experiences.',
        contentResume2:
            'I contributed to auditing the established Design System and restructuring its foundations, token architecture, component library and Figma migration workflow.',

        titleIntroduction: '01 — Project context',
        contentIntroduction:
            'Hub had an established Design System, but its foundations and component dependencies had evolved across the product. The project required a more deliberate structure for foundations, themes and component migration without interrupting active design work.',

        findingsTitle: '02 — Auditing the existing system',
        finding1:
            'Component requests and handoff steps existed, but the workflow lacked enough clarity for consistent review and delivery.',
        finding2:
            'Color and typography styles were associated with raw values or local decisions rather than a clearly structured primitive and semantic foundation.',
        finding3:
            'The existing component library concentrated dependencies and handoff knowledge in one Figma file, increasing the risk of broad changes.',
        finding4:
            'Theme work had begun, but the visual system needed a more explicit architecture before it could support consistent light, dark and future brand themes.',
        whatIDidTitle: '03 — Rebuilding the foundations',
        whatIDidDescription:
            'I reorganized the system around extended primitive scales and semantic tokens. Primitive values provide reusable raw scales, while semantic tokens communicate their intended interface use and can be applied consistently to components.',

        inventoryTitle: 'Interface Inventory',
        inventoryDescription:
            'The interface inventory exposed inconsistent color, typography and component patterns across the product. It provided the basis for deciding which foundations and components needed to be standardized.',

        themeImplementationyTitle: '04 — Designing the theme architecture',
        themeImplementationyDescription:
            'The theme model used semantic categories to connect values to interface roles. This supported the initial light/dark direction and created a foundation for future multiple-brand themes without claiming that every theme or platform implementation was completed.',
        foundationsTitle: 'Foundations',
        foundationsDescription:
            'The foundation work covered color, typography, spacing, elevation and icons. Independent scales made the values easier to extend while reducing duplicated or ambiguous naming.',
        primitiveTitle: 'Primitive tokens',
        primitiveDescription:
            'Independent scales for color, spacing, typography, elevation and other foundational values.',
        semanticTitle: 'Semantic tokens',
        semanticDescription:
            'Meaningful tokens reference primitives for roles such as background, surface, content and action.',
        themeTokenTitle: 'Theme configuration',
        themeTokenDescription:
            'Semantic roles were configured for light and dark themes and prepared for future brand themes.',
        componentTokenTitle: 'Component consumption',
        componentTokenDescription:
            'Components consume semantic tokens through documented usage examples and interface states.',
        tokensTitle: 'Design Tokens',
        tokensDescription:
            'Primitive tokens describe raw values. Semantic tokens translate those values into interface meaning, such as background, surface, content or action roles. The separation keeps visual meaning independent from a single implementation value.',
        componentsTitle: 'Components Migration',
        componentsDescription:
            'I proposed and established a new Figma component library, reviewed and updated components against the rebuilt foundations and semantic tokens, and created links to the updated component structures. Component organization retained the existing Atoms, Molecules, Organisms and Templates sections, which were stakeholder and development-team conventions. Alphabetical organization was considered as a possible future improvement, rather than an implemented change.',
        pagesTitle: '06 — Product screen migration',
        pagesDescription:
            'The design-side migration continued through existing product design files. I updated screens using copies of the new components and completed this migration to the point of my involvement. The work was design-side Figma migration, not verified production implementation.',
        migrationTitle: '05 — A controlled migration strategy',
        migrationDescription:
            'The existing Figma library was preserved as the legacy source while a new independent library became the migration target. Direct restructuring was risky because component dependencies crossed active design files and multiple stakeholders reviewed the same components. Separating the libraries avoided confusion, protected existing work and gave the new architecture a controlled place to evolve.',
        governanceTitle: '07 — Governance and engineering collaboration',
        governanceDescription:
            'I defined and documented component request and handoff steps in Figma, clarifying design and development responsibilities and the information needed before implementation. I collaborated with developers during implementation validation and documented component specifications. Engineering migration was partial and still required platform-specific clarification across iOS and Android as well as engineering bandwidth.',
        resultsTitle: '08 — Outcome and limitations',
        resultsBullet1:
            'Established an audit-based primitive and semantic foundation structure for color, typography, spacing, elevation and icons.',
        resultsBullet2:
            'Created a controlled Figma migration target and separated it from the legacy component library.',
        resultsBullet3:
            'Completed design-side component and product-screen updates to the point of my involvement.',
        resultsBullet4:
            'Implementation migration remained ongoing: not every component was migrated, and platform-specific engineering constraints required further clarification.',
    },
]

export const Startoken: ProjectContent[] = [
    {
        id: 7,
        key: 'startoken',
        headTitle: 'Startoken — Design Token Management Platform',
        roleTitle: 'Role:',
        role: 'Design Systems · Design Tokens · Frontend Implementation',
        dateTitle: 'Date:',
        date: '2025',
        companyTitle: 'Company:',
        company: 'Personal Product',

        subtitleResume: 'Design tokens from definition to code',
        titleResume: 'Startoken',
        tagline:
            'From Figma variables to structured token workflows',
        contentResume:
            'Startoken is an independent tooling platform for creating and naming design tokens, resolving relationships, extracting Figma Variables and preparing CSS, SCSS or JSON output.',
        contentResume2:
            'The platform connects token generation, reusable libraries, live preview and Figma workflows with a code-oriented export pipeline.',

        // --- 1. Context ---
        contextTitle: 'Context',
        contextDescription:
            "Design tokens sit between design and implementation, but the two sides don't always speak the same language. Figma variables can describe a system well inside a design tool, while production code needs predictable names, formats, relationships and outputs.",
        contextDescription2:
            'I wanted to explore what a token workflow could look like when those constraints are considered from the beginning.',

        // --- 2. Problem ---
        problemTitle: 'Problem',
        problemDescription:
            'The more a design system grows, the harder it becomes to keep token naming and output consistent across themes, platforms and codebases. I was particularly interested in four problems:',
        problem1: 'Different naming conventions between design and code',
        problem2: 'Transforming tokens into multiple formats',
        problem3:
            'Resolving relationships between primitive and semantic values',
        problem4:
            'Keeping theme-specific information from becoming difficult to maintain',

        // --- 3. Strategy ---
        strategyTitle: 'Strategy',
        strategyDescription:
            'Rather than building another interface for editing tokens, I designed a pipeline that could take structured token data and transform it through a series of predictable steps.',
        strategy1Title: 'Start with a standard',
        strategy1:
            'Use a DTCG-aligned token shape as the foundation for supported token structure, aliases and theme handling.',
        strategy2Title: 'Separate concerns',
        strategy2:
            'Keep extraction, normalization, transformation and output as distinct stages instead of combining them into one process.',
        strategy3Title: 'Resolve relationships',
        strategy3:
            'Support aliases and token references so semantic tokens can build on primitive values without duplicating them.',
        strategy4Title: 'Keep the pipeline extensible',
        strategy4:
            'Design the transformations so additional outputs and workflows can be added without rebuilding the entire system.',

        // --- 4. Architecture ---
        architectureTitle: 'Architecture',
        architectureDescription:
            'The pipeline separates each transformation step so token data can be validated and inspected as it moves from input to export.',
        architecturePipeline:
            'Figma Variables → Plugin Sync or Web Input → Normalizer → Resolver → CSS/SCSS/JSON Output → Preview',

        architectureDetail1Title: 'Why a DTCG-aligned structure?',
        architectureDetail1:
            'Problem: Align design-tool exports with a predictable token structure. Implementation: Startoken uses DTCG-shaped $value and $type properties for supported tokens. Trade-off: It supports a selected subset of types and excludes arrays and unsupported composite structures, so this is not full DTCG interoperability.',

        architectureDetail2Title:
            'Why a custom engine instead of existing tools?',
        architectureDetail2:
            'Problem: Keep normalization and output transformations independently testable. Implementation: The monorepo uses a purpose-built TypeScript engine for alias resolution and CSS/SCSS/JSON transformation. Trade-off: The engine requires its own maintenance. The Figma plugin uses a separate implementation and does not consume the same package.',

        architectureDetail3Title: 'How alias resolution works',
        architectureDetail3:
            "Aliases such as {color.brand.primary} are validated and followed recursively. Resolved values are memoized, while missing references and circular chains return descriptive errors instead of continuing silently. The result is a flat resolved map used by CSS, SCSS, JSON and live preview.",

        architectureDetail4Title: 'Trade-offs and limitations',
        architectureDetail4:
            "Parsing, resolution and preview run in the web application. Supabase provides persistence and synchronization, while separate plugin and API integrations handle Figma and GitHub workflows. Normalization is limited to the current Startoken format and plain DTCG-shaped input; unsupported structures may require mapping work.",

        architectureDetail5Title: 'Theme extraction',
        architectureDetail5:
            'The engine detects light/dark theme structures and merges theme-specific semantics with foundation tokens before resolution. The web pipeline can generate theme-aware CSS and preview values. This is implemented source behavior, not a verified production deployment or measured CSS conflict guarantee.',
        architectureMonorepo:
            '@startoken/engine is a zero-runtime-dependency TypeScript package used by the monorepo web application. The Figma plugin has a separate implementation, and the API repository provides GitHub synchronization rather than consuming the monorepo engine.',

        // --- 5. System Design Decisions ---
        systemDecisionsTitle: 'System Design Decisions',
        systemDecisionsDescription:
            'These decisions separate token structure, processing and integration boundaries while documenting their trade-offs.',

        systemDecision1Title: 'Zero-dependency TypeScript engine',
        systemDecision1:
            'Decision: Keep the core engine free of runtime dependencies. Trade-off: Common utilities are maintained locally. Result: The engine can be bundled for browser and Node use, and resolver and transformer behavior can be tested independently. The plugin does not share this package implementation.',

        systemDecision2Title: 'Client-side processing vs backend',
        systemDecision2:
            "Decision: Run parsing, resolution and transformation in the browser. Trade-off: Processing stays client-side, while Supabase handles persistence and a separate API handles GitHub synchronization. Result: The web workflow can preview and export token output without presenting browser processing as verified production infrastructure.",

        systemDecision3Title: 'Normalization as a first-class pipeline stage',
        systemDecision3:
            "Decision: Treat Figma-to-DTCG conversion as an explicit normalization stage. Trade-off: It requires mapping Figma variable structures and maintaining that boundary. Result: Figma extraction, token normalization, alias resolution and export remain independent. JSON or API inputs can enter the pipeline after normalization instead of requiring a separate implementation.",

        systemDecision4Title: 'Theme separation at the token level',
        systemDecision4:
            'Decision: Extract light/dark theme structures during normalization and resolve theme-specific token sets. Trade-off: Theme consumers need to load the appropriate output. Outcome: The pipeline can generate theme-aware CSS and preview values. This is source behavior rather than an independently verified production deployment.',

        // --- 6. Pipeline Implementation ---
        executionTitle: 'Pipeline Implementation',
        executionDescription:
            'The final pipeline connects the previous decisions into an end-to-end flow: Figma variables are extracted, normalized, transformed and resolved before being prepared for output.',

        execution1Title: 'Browser pipeline and live preview',
        execution1Description:
            'The web pipeline implements input, parsing and normalization, alias resolution, CSS/SCSS/JSON output and live preview. Each stage can be inspected as token data moves through the interface.',

        execution2Title: 'Figma plugin extraction',
        execution2Description:
            'The separate Figma plugin extracts local variables and can export JSON or CSS variables. It also includes a standard synchronization path to the Startoken service and a separate GitHub-oriented integration path.',

        execution3Title: 'Live token preview',
        execution3Description:
            'Resolved tokens are applied to sample components as CSS custom properties. The preview updates as token data moves through the pipeline and provides a visual review before copy or download.',

        execution4Title: 'Naming playground and token generation',
        execution4Description:
            'The naming playground generates and compares naming structures, previews token names and sends example data into the pipeline for testing.',
        execution5Title: 'Token libraries and publishing state',
        execution5Description:
            'The library workflow lets users save token sets and distinguish draft work from published libraries before reuse in the pipeline.',

        // --- 7. Outcome ---
        outcomeTitle: 'Outcome',
        outcomeDescription:
            'Startoken demonstrates a working independent platform for generating naming structures, processing token JSON, resolving aliases, previewing values and exporting development-oriented formats.',
        outcomeDetail:
            'Building the pipeline clarified the boundaries between token modeling, normalization, resolution, export and application preview.',

        // --- 8. What I Learned ---
        learnedTitle: 'What I learned',
        learnedDescription1:
            'The biggest lesson was that a token pipeline is less about converting files and more about defining clear boundaries between design decisions and implementation decisions. Working through those boundaries in code changed how I think about token architecture, naming and system flexibility.',
        learnedDescription2: '',
        learnedDescription3: '',

        // --- 9. Impact ---
        impactTitle: 'Engineering Evidence',
        impactDescription:
            'Verified source and build evidence from the implemented repositories:',
        impact1:
            'The engine passed 104 tests across schema, normalizer, resolver and transformer modules.',
        impact2:
            'The Figma plugin passed 15 tests covering sync handoff, response validation, URL safety and state handling.',
        impact3:
            'The monorepo web/engine build, Figma plugin build and API TypeScript build completed successfully. The plugin build used a placeholder anon key.',
        impact4:
            'No separate web-app or API test suite was identified. These checks validate source behavior and builds; they do not independently verify deployed Supabase, Vercel or Figma Marketplace behavior.',

        // --- 8. Why This Matters ---
        whyThisMattersTitle: 'Why This Matters',
        whyThisMattersDescription:
            'Design systems are maturing, but the tooling between Figma and production code has not kept pace. Most teams rely on manual processes or loosely connected plugins that produce inconsistent results. The gap is structural: Figma speaks one language (collections, modes, local variables), code speaks another (CSS properties, SCSS maps, JSON dictionaries), and there is no reliable translation layer between them.',
        whyThisMattersDetail:
            'Startoken treats token translation as a first-class product problem: typed stages, alias resolution, theme handling and multiple output formats support a more intentional design-to-development workflow.',

        // --- 9. Future Improvements ---
        improvementsTitle: 'Future Improvements',
        improvementsDescription: 'Planned enhancements to extend the system:',
        improvement1:
            'CLI integration, enable token generation as a build step, with validation gates in pull requests to catch breaking token changes before merge.',
        improvement2:
            'API for CI/CD pipelines, expose the engine as a service endpoint so token updates can trigger automated builds and deployments across products.',
        improvement3:
            'Plugin/platform synchronization, continue refining the existing sync workflow and define a more explicit update and recovery contract.',
        improvement4:
            'Token library versioning, track changes over time with semantic versioning and enable rollback for breaking token updates.',
        improvement5:
            'Large token set optimization, benchmark and improve resolver behavior for larger libraries using validated performance tests and more efficient traversal if needed.',

        finalReflection:
            'Startoken reflects how I approach system problems: identify the structural gap, design a pipeline that separates concerns, and build it end-to-end with deterministic, testable stages. It demonstrates hands-on engineering paired with design systems thinking, the intersection where I do my strongest work.',
    },
]

export const MUIK: ProjectContent[] = [
    {
        id: 7,
        key: 'MUIK',
        headTitle: 'MUIK: Motion UI Kit',
        roleTitle: 'Role:',
        role: 'Design Systems · UI Design · Design Engineering',
        dateTitle: 'Date:',
        date: '2025',
        companyTitle: 'Project type:',
        company: 'Independent project',

        // Introduction Section
        subtitleResume: 'Design systems, implemented',
        titleResume: 'MUIK',
        contentResume:
            'MUIK started as an exploration of how motion could become a reusable part of a design system rather than a collection of isolated animations. I wanted to understand how principles such as consistency, scalability, and accessibility could translate into working React components.',
        contentResume2:
            'The project evolved into an independent component library where I could investigate component architecture, design tokens, interaction patterns, accessibility, and the engineering decisions behind a maintainable UI system.',

        bullet1: 'Reusable motion patterns built with React and Framer Motion',
        bullet2: 'Animation tokens for easing, duration and scale',
        bullet3: 'Responsive and dark-mode architecture',
        bullet4: 'Motion patterns designed with accessibility in mind',

        // Focus Section
        focusTitle: 'Focus',
        focusContent:
            'MUIK connects design-system thinking with implementation: a public React and TypeScript source library covering components, semantic tokens, themes, motion, documentation, accessibility, and validation.',

        // From System to Implementation Section
        implementationTitle: 'From system to implementation',
        implementationContent:
            'The project did not stop at a visual motion specification. Implementing the examples in React made the system’s decisions testable: how components expose state, how native controls are extended, when compatibility matters, and which interaction behavior must remain consistent across examples.',

        // Technical Approach Section
        technicalTitle: 'Technical approach',

        techBlock1Title: 'React + Framer Motion',
        techBlock1Content:
            'Components were built in React, with Framer Motion handling the animation layer and allowing the motion patterns to be tested in a working interface.',

        techBlock2Title: 'Motion tokens',
        techBlock2Content:
            'Animation decisions such as duration, easing and scale were treated as reusable system values instead of component-specific values.',

        techBlock3Title: 'Component thinking',
        techBlock3Content:
            'I structured the examples around reusable patterns rather than one-off animations, so the same principles could be applied across different components.',

        techBlock4Title: 'Responsive + dark mode',
        techBlock4Content:
            'The interface was designed to work across viewport sizes and themes, keeping the motion examples consistent as the UI changes.',

        // Accessibility Section
        accessibilityTitle: 'Accessibility',
        accessibilityContent:
            'Accessibility influenced component semantics and state behavior, not just a final review step. The implementation uses native form controls, accessible names, keyboard interaction, dialog focus management, associated validation, live announcements, and targeted reduced-motion behavior.',

        // Try the System Section
        trySystemTitle: 'Try the system',
        trySystemContent:
            'The project is available as an interactive demo where the motion patterns can be experienced directly in working components.',
        trySystemNote:
            'The interactive demo is hosted separately and maintained as part of the Motion UI Kit project.',

        // Why Make Motion a System Section
        whyMotionTitle: 'Why make motion a system?',
        whyMotionContent:
            'Treating motion as part of the design system makes it easier to reuse decisions instead of recreating them for every component.',

        whyMotionBenefit1: 'Consistent easing and timing',
        whyMotionBenefit2: 'Reusable interaction patterns',
        whyMotionBenefit3: 'Clearer guidance for designers and developers',

        // What I Learned Section
        learnedTitle: 'What I learned',
        learnedContent1:
            'Building the project helped me understand where a motion system needs rules and where it still needs flexibility. Implementing the components in React also changed some of my design decisions, especially around reusable patterns, states and how much control a component should expose.',

        learnedContent2:
            'It reinforced something I find valuable about working between design and code: implementation is not only a final step. It can reveal better decisions about the system itself.',

        heroCaption:
            'A public React source library with real components, tokens, documentation, and validation infrastructure.',
        tldrTitle:
            'Independent work, not production work.',
        tldrContent:
            'MUIK demonstrates how I translate design-system principles into React components. My professional design-systems work remains separate evidence of experience in production environments.',
        componentSectionLabel: 'Component architecture',
        componentTitle: 'From motion exploration to reusable behavior',
        componentContent:
            'The central question changed from “How should this move?” to “How can this behavior stay predictable when someone else composes it?” Controlled and uncontrolled states, forwarded native attributes, clear callbacks, and compatibility exports became part of the design, not implementation details added later.',
        componentCaption:
            'Components are organized around reusable product needs, not isolated animation demos.',
        tokensSectionLabel: 'Tokens and theming',
        tokensTitle: 'One semantic contract across themes',
        tokensContent1:
            'Raw color scales feed semantic tokens for backgrounds, text, borders, surfaces, and feedback. Components consume those semantic names, so light and dark themes can change without replacing component logic.',
        tokensContent2:
            'Typography, spacing, radius, shadows, motion, and z-index use the same system-level approach. Compatibility aliases preserve older names while the canonical token contract evolves.',
        lightThemeCaption: 'Light theme',
        darkThemeCaption: 'Dark theme',
        motionSectionLabel: 'Motion architecture',
        motionTitle: 'Motion communicates state',
        motionContent1:
            'Shared duration and easing values make motion repeatable across routes, loading states, overlays, controls, and feedback. Decorative motion and essential interaction feedback are handled separately so reduced-motion preferences can remove movement without removing meaning.',
        motionContent2:
            'The source subscribes to runtime media-query changes rather than reading the preference only once.',
        motionCaption:
            'Duration and easing are exposed as interactive system values, not component-specific effects.',
        a11ySectionLabel: 'Accessibility and interaction',
        a11yTitle: 'Behavior is part of the component contract',
        a11yContent:
            'Modal and Drawer examples verify focus entry, containment, restoration, Escape dismissal, body scroll locking, and accessible naming. These checks support accessibility work but do not claim full WCAG conformance. Manual VoiceOver verification remains outstanding.',
        modalCaption: 'Modal: focus containment and restoration.',
        drawerCaption: 'Drawer: portal layering, navigation, and scroll locking.',
        decisionsSectionLabel: 'Architecture',
        decisionsTitle: 'Engineering decisions and trade-offs',
        decisionsIntro:
            'The goal was not to add technical surface area. Each decision solved a specific reuse, consistency, or interaction problem.',
        stateTitle: 'Component state and APIs',
        stateContent:
            'Problem: consumers may need either internal state or application ownership. Approach: Checkbox and Toggle support controlled and uncontrolled patterns while forwarding native attributes. Why: the API stays flexible without requiring a separate interaction model.',
        semanticTitle: 'Semantic tokens',
        semanticContent:
            'Problem: components break when a theme needs different raw values. Approach: primitives feed semantic mappings for intent such as text primary and surface. Why: light and dark themes can change without changing component logic.',
        overlayTitle: 'Overlay architecture',
        overlayContent:
            'Problem: overlays can conflict in stacking order and keyboard behavior. Approach: Modal and Drawer use portals, explicit z-index layers, focus containment and restoration, Escape handling, and body-scroll locking. Why: nested or repeated patterns remain predictable.',
        reducedTitle: 'Reduced motion',
        reducedContent:
            'Problem: motion can support understanding while still becoming uncomfortable. Approach: interaction motion combines Framer Motion with a live media-query subscription. Why: movement is reduced without removing state feedback, including when the preference changes during use.',
        splittingTitle: 'Route-level code splitting',
        splittingContent:
            'Problem: documentation and examples made the first entry unnecessarily heavy. Approach: each documentation and example route is loaded independently with React.lazy. Why: visitors receive the shell quickly while route-specific code and styles load when needed.',
        qualityTitle: 'Engineering quality',
        qualityIntro:
            'Validation focused on outcomes: component behavior, accessible interaction, compatibility, initial loading, and dependency risk.',
        conclusionLabel: 'What I learned',
        conclusionTitle: 'Moving from component appearance to system behavior',
        conclusionContent1:
            'MUIK helped me move beyond defining how components should look and behave, toward understanding how they are architected, implemented, tested, and maintained.',
        conclusionContent2:
            'It reinforced my interest in bridging design systems and frontend engineering, where design decisions become reusable, accessible, and functional interfaces.',
        liveButton: 'Live MUIK demo',
        sourceButton: 'View source',
        roleTag1: 'Design systems',
        roleTag2: 'React',
        roleTag3: 'TypeScript',
        roleTag4: 'SCSS',
        roleTag5: 'Framer Motion',
        roleTag6: 'Storybook',
        roleTag7: 'Vitest',
        qualityMetric1Value: '144',
        qualityMetric1Text:
            'Passing tests across 17 test files, covering component behavior, accessibility behavior, themes, layering, compatibility, and motion. Automated axe checks support but do not prove full WCAG conformance; manual VoiceOver verification remains outstanding.',
        qualityMetric2Value: '−40.7%',
        qualityMetric2Text:
            'Lower initial JavaScript entry: 702,984 B to approximately 416.6 kB.',
        qualityMetric3Value: '−51.9%',
        qualityMetric3Text:
            'Lower initial CSS assets: 274,525 B to 132,081 B.',
        qualityMetric4Value: '0',
        qualityMetric4Text:
            'Production-only npm audit vulnerabilities reported on December 30, 2026. Development dependencies and transitive packages are outside this stated scope.',
        qualityComparisonTitle: 'Initial-entry comparison',
        qualityCaption:
            'Reconstructed comparison of committed source states, comparing initial entry assets only. Route-level loading separates route-specific assets; these figures do not represent total generated JavaScript or CSS. Build toolchain and dependencies differed between the source states.',
        qualityTableMeasurement: 'Measurement',
        qualityTableBefore: 'Before',
        qualityTableAfter: 'After',
        qualityTableJavaScript: 'Initial JavaScript',
        qualityTableCSS: 'Initial CSS',
        qualityTableBeforeJS: '702,984 B',
        qualityTableAfterJS: '≈416.6 kB',
        qualityTableBeforeCSS: '274,525 B',
        qualityTableAfterCSS: '132,081 B',
    },
]

export const Affirm: ProjectContent[] = [
    {
        id: 9,
        key: 'affirm',
        headTitle: 'Affirm: Design Systems & Engineering',
        roleTitle: 'Role:',
        role: 'Senior Design Systems Designer',
        dateTitle: 'Focus:',
        date: 'Design systems, interaction design, design engineering',
        companyTitle: 'Company:',
        company: 'Affirm',

        subtitleResume: 'Affirm Design System',
        titleResume: 'Designing systems, not only interfaces.',
        contentResume:
            "I supported Affirm's Design System team through BlueCloud, collaborating across Design Systems, Product Design, and Engineering.",
        contentResume2:
            'My work connected component architecture, documentation, tooling, and mobile interaction patterns. It combined design exploration, technical investigation, implementation validation, and focused code contributions.',

        scopeLabel: 'Section 02: Scope of contribution',
        scopeTitle: 'Where the system work connected',
        scope1Title: 'Row component architecture',
        scope1Description: 'Flexible layouts, text behavior, spacing, and responsive patterns.',
        scope2Title: 'Documentation extraction plugin',
        scope2Description: 'A structured Figma workflow that verifies evidence instead of guessing.',
        scope3Title: 'Merchant Autofill',
        scope3Description: 'Nested component detection and improved Figma workflows.',
        scope4Title: 'Supernova migration',
        scope4Description: 'A source-of-truth model and foundation documentation cleanup.',
        scope5Title: 'Pull-to-refresh',
        scope5Description: 'A reusable cross-platform interaction pattern.',

        collaborationTitle: 'Production context, clearly separated.',
        collaborationContent:
            'The work below distinguishes implemented system updates from explorations and proposed improvements. Engineering and other system contributors remained responsible for platform implementation and library ownership.',

        overviewLabel: 'Section 02: Overview',
        overviewTitle: 'Designing the system, not only the interface',
        overviewContent1:
            'At Affirm, production Design System work connected more than visual consistency. Component architecture, interaction behavior, documentation, tooling, and implementation constraints all shaped the final experience.',
        overviewContent2:
            'My contribution combined Design Systems design, technical exploration, workflow improvements, implementation validation, and selected code improvements. I collaborated with engineering and system contributors, without owning every system or production implementation decision.',

        rowLabel: 'Component architecture and evolution',
        rowTitle: 'Evolving Row without breaking existing implementations',
        rowTitleLine1: 'Evolving Row',
        rowTitleLine2: 'without breaking existing implementations',
        rowContent1:
            'The existing Row component needed greater flexibility to support more complex content, transaction experiences, and responsive layouts.',
        rowContent2:
            'I audited the component and nested dependencies, defined properties and token mappings, evaluated accessibility, and validated implementation with engineering.',
        rowDecisionsLabel: 'Four important decisions',
        rowDecision1Title: 'Introducing the Advanced Row variant',
        rowDecision1:
            'A new architecture with Standard, Stacked, and Transaction layouts, made available through Storybook for all feature teams.',
        rowDecision2Title: 'Defining flexible text behavior',
        rowDecision2:
            'Hug Content, Wrap, and Truncate behaviors for different content and responsive needs.',
        rowDecision3Title: 'Introducing dedicated spacing tokens and Merchant Logo integration',
        rowDecision3:
            'Six spacing tokens and parent-controlled Merchant Logo sizing.',
        rowDecision4Title: 'Exploring additional interaction and composition capabilities',
        rowDecision4:
            'Persistent selection and Row/List of Rows composition.',
        rowProductionTitle: 'Production',
        rowProduction1:
            'Advanced Row variant and its three layouts, available to feature teams through Storybook.',
        rowProduction2:
            'Six dedicated spacing tokens.',
        rowProduction3:
            'Merchant Logo parent-controlled sizing.',
        rowProduction4:
            'Localization-related improvements, with the exact shipped scope to be confirmed.',
        rowFigmaTitle: 'Figma exploration',
        rowFigma1:
            'Persistent selection architecture and visual treatment.',
        rowFigma2:
            'Row and List of Rows composition proposal.',
        rowLegacyNote:
            'The Legacy Row belongs to a separate story. It was not preserved as a configuration within Advanced Row.',

        refreshLabel: 'Interaction architecture and design-to-code validation',
        refreshTitle: 'Standardizing a cross-platform interaction',
        refreshTitleLine1: 'Defining a',
        refreshTitleLine2: 'consistent refresh mechanism',
        refreshContent1:
            'I audited loading patterns across iOS and Android and led the interaction exploration for a reusable, top-overlay refresh experience.',
        refreshContent2:
            'I specified thresholds, safe areas, indicator behavior, and motion, reused CircularLoader, and separated reusable refresh behavior from screen-level loading responsibilities. Figma Make helped validate the state model and progressive feedback before implementation.',

        merchantLabel: 'Design System integration with existing tooling',
        merchantTitle: 'Making a Figma plugin work with a Design System',
        merchantTitleLine1: 'Extending Merchant Autofill',
        merchantTitleLine2: 'beyond flat component structures',
        merchantContent1:
            'The original plugin, created by Ani Chauhan, worked with flat cards and exact layer names but could not reliably identify nested Design System merchant logo components.',
        merchantContent2:
            'I defined improvements for nested component detection, DS Mode, Any Shape, and Create Template, along with selection and data-quality workflows.',
        merchantContent3:
            'Implementation and debugging were supported by Claude as an AI pair-programming tool. I defined the behavior, investigated the existing architecture, reviewed the changes, and validated the results in Figma.',
        merchantDelivery:
            'DS Mode and related improvements were absorbed into the owner’s main branch. A final PR containing additional fixes remains open for review.',

        docsLabel: 'Documentation automation and technical architecture',
        docsTitle: 'A Figma Plugin That Refuses to Guess',
        docsTitleLine1: 'Using documentation',
        docsTitleLine2: 'to expose system quality issues',
        docsMigrationLabel: '01: Supernova, Establishing a source of truth',
        docsContent1:
            'Migrating documentation from Notion to Supernova was more than a content transfer. Information was fragmented across Figma, Notion, token sources, code references, and legacy documentation, often with different terminology and structures.',
        docsContent2:
            'I contributed to the documentation information architecture and audited foundations and token collections. Comparing Figma variables, exports, code references, and existing documentation helped establish a source-of-truth approach and exposed outdated references, naming inconsistencies, token-quality issues, and governance gaps. I collaborated with engineering and library owners to prioritize corrections, while implementation ownership remained with them.',
        docsPluginLabel: '02: Documentation plugin',
        docsPluginTitle: 'Automating without guessing',
        docsPluginContent1:
            'Extract what Figma knows. Verify against implementation. Use existing documentation only as supporting context. Never invent missing design guidance.',
        docsPluginContent2:
            'I contributed product direction, extraction architecture, the component and bound-variable data model, and the legacy-document reference layer. A second contributor owned usage recommendations and validation.',
        docsPluginStatus:
            'Phase 1 extraction and formatting was completed end-to-end, with 59 legacy documentation files exported, parsed, and made available as a reference corpus. Phase 2 implementation cross-checking and conflict detection was scoped but had not started.',
        docsPrincipleTitle: 'Five important decisions',
        docsDecision1: 'Separate extraction logic from output formatting.',
        docsDecision2: 'Establish a source-of-truth hierarchy.',
        docsDecision3: 'Use different merge behavior for different documentation sections.',
        docsDecision4: 'Display “Needs documentation” when guidance cannot be verified.',
        docsDecision5: 'Preserve and query the legacy documentation corpus through a manual export pipeline.',

        supernovaLabel: 'Governance and token quality',
        supernovaTitle: 'Using documentation to expose Design System quality issues',
        supernovaContent1:
            'The migration began as a documentation update and revealed inconsistencies across Figma, code, and legacy documentation.',
        supernovaContent2:
            'Findings focused on typography aliases, radius scale inconsistency, and publishing scope.',
        supernovaOutcome:
            'The release covered four foundations and established a documented source-of-truth hierarchy.',

        explorationLabel: 'Section 07: Exploration',
        explorationTitle: 'Motion and bottom navigation: Prototyping motion before implementation',
        explorationTitleLine1: 'Motion and bottom navigation',
        explorationTitleLine2: 'Prototyping motion before implementation',
        explorationContent1:
            'Using Figma Make, I explored bottom navigation interactions, component states, transitions, and motion behavior before implementation. The interactive prototypes made the intended behavior easier to evaluate and communicate.',
        explorationContent2:
            'This was a supporting interaction exploration, not a confirmed production implementation or release.',

        collaborationSectionLabel: 'Section 08: Collaboration',
        collaborationSectionTitle: 'Validation, discussion, and shared ownership',
        collaborationCard1Title: 'Design-to-code discussions',
        collaborationCard1Content:
            'I discussed design requirements and implementation constraints, reviewed GitHub pull requests, and inspected component structure, properties, and token usage.',
        collaborationCard2Title: 'Implementation validation',
        collaborationCard2Content:
            'I used iOS and Android simulators to validate behavior and compare platform differences. This was implementation validation, not ownership of the entire frontend implementation.',
        collaborationCard3Title: 'Cross-team resolution',
        collaborationCard3Content:
            'I worked with engineers and Design System contributors to clarify specifications, resolve issues, and refine component behavior. Direct code contributions were separate, focused contributions.',

        reflectionLabel: 'Section 09: Reflection',
        reflectionTitle: 'Components are decisions, not only interfaces',
        reflectionContent:
            'Working within a production Design System changed how I evaluate design work. A component combines structure, behavior, accessibility, technical constraints, implementation, documentation, and long-term maintainability. This experience continues to shape my approach to Design Engineering and design-to-code collaboration without positioning me as a professional frontend engineer.',
        roleTag1: 'Design systems',
        roleTag2: 'Interaction design',
        roleTag3: 'Documentation',
        roleTag4: 'Figma tooling',
        roleTag5: 'Design engineering',
        roleTag6: 'Cross-platform',
        overviewMediaLabel: 'Affirm system overview',
        overviewMediaDescription:
            'Reserved for an overview of component and documentation work',
        overviewPlaceholderLabel: 'Affirm project overview',
        overviewPlaceholderDescription: 'Project overview image or video',
        rowMediaLabel: 'Row component architecture',
        rowMediaDescription:
            'Storybook and Figma evidence for the Advanced Row architecture and its Standard, Stacked, and Transaction layouts',
        rowStorybookMediaLabel: 'Advanced Row in Storybook',
        rowStorybookMediaDescription:
            'Advanced Row layouts and variants documented for feature teams',
        refreshMediaLabel: 'Pull-to-refresh prototype',
        refreshMediaDescription:
            'Figma Make prototype demonstrating states and interaction behavior',
        merchantMediaLabel: 'Merchant Autofill plugin',
        merchantMediaDescription:
            'Screen recording demonstrating the workflow',
        merchantPrMediaLabel: 'Merchant Autofill pull request',
        merchantPrMediaDescription:
            'Pull request evidence for the completed and open plugin fixes',
        supernovaMediaLabel: 'Supernova documentation',
        supernovaMediaDescription: 'Documentation screenshot',
        tokenAuditMediaLabel: 'Foundation token audit',
        tokenAuditMediaDescription:
            'Foundation token audit, source comparison, or documentation-plugin evidence',
        bottomNavMediaLabel: 'Bottom navigation prototype',
        bottomNavMediaDescription:
            'Figma Make prototype showing interaction and motion concepts',
        thankYou: 'Thank you',
    },
]
