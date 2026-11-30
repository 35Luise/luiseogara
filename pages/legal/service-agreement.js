import Head from 'next/head';
import Link from 'next/link';
import Container from '../../components/ui/Container';
import PageLayout from '../../components/layout/PageLayout';

const sections = [
    {
        title: 'Introduction',
        content: 'This Service Agreement outlines the general terms under which Luise Ogara provides website development, website maintenance, search engine optimization, hosting and domain setup, and API and third-party integration services. The specific terms of each engagement will be confirmed in a separate quotation, proposal, or written project agreement.',
    },
    {
        title: 'Scope of Work',
        content: 'The services provided will be based on the requirements agreed upon with the client. Each project proposal should identify the agreed deliverables, features, pages, integrations, responsibilities, and any services excluded from the project. Work outside the agreed scope may require additional fees and an adjusted timeline.',
    },
    {
        title: 'Project Proposals and Acceptance',
        content: 'Before work begins, the client will receive a quotation or project proposal outlining the relevant project details. A project will be considered accepted when the client confirms their agreement in writing and satisfies any agreed initial payment requirements.',
    },
    {
        title: 'Pricing and Payments',
        content: 'Project fees and payment arrangements will be communicated and agreed upon before work begins. Depending on the project, payments may be divided into an initial deposit, milestone payments, and a final balance. The applicable amounts, due dates, and payment methods will be stated in the individual project agreement. Additional work not included in the original scope may be quoted separately.',
    },
    {
        title: 'Deposits and Project Commencements',
        content: 'Where an initial deposit is required, work will generally begin after the agreed deposit has been received and the necessary project information has been provided. The deposit amount and its treatment in the event of cancellation will be specified in the individual project agreement.', 
    },
    {
        title: 'Project Timelines and Delays',
        content: 'Estimated timelines will be communicated based on the agreed project scope. Delivery dates may be affected by delayed client feedback, missing content, changes to requirements, third-party service issues, or circumstances beyond reasonable control. Any significant changes to the expected timeline will be communicated to the client.',
    },
    {
        title: 'Revisions and Changes',
        content: 'The number of included revision rounds and the process for requesting changes will be stated in the project proposal. Revisions should remain within the original agreed scope. New features, substancial redesigns, or aditional requirements may attract extra charges and extend the project timeline.',
    },
    {
        title: 'Client Responsibilities',
        content: 'The client agrees to provide accurate project information, content, images, branding materials, approvals, and access credentials reasonably required to complete the work. The client is responsible for ensuring that materials supplied for the project may lawfully be used. Delays in providing required materials or feedback may affect delivery.',
    },
    {
        title: 'Ownership and Intellectual Property',
        content: 'Unless otherwise agreed in writing, ownership of custom project deliverables intended for the client will transfer to the client after all agreed project payments have been received. Third-party software, plugins, fonts, stock assets, frameworks, and other licensed materials remain subject to their respective license terms. Pre-existing tools, reusable code, and development resources may remain the property of their original owners.',
    },
    {
        title: 'Hosting, Domains and Third-Party Services',
        content: 'Hosting, domain registration, SSL certificates, plugins, APIs, email services, and other third-party products may involve separate charges and provider terms. Unless explicitly included in the project agreement, these recurring or usage-based costs are the client\'s reponsibility. We cannot guarantee the uninterrupted availability or performance of services operated by third parties.',
    },
    {
        title: 'Website Maintenance and Support',
        content: 'Ongoing maintenance, updates, backups, monitoring, security checks, and technical support are included only where agreed as part of a maintenance arrangement or separate service package. Work outside an agreed maintenance scope may be charged separately. Clients are responsible for maintaining their own access to relevant accounts and services.',
    },
    {
        title: 'Search Engine Optimization',
        content: 'SEO services may include agreed activities such as on-page optimization, technical improvements, and search visibility recommendations. Search engine rankings, traffic, indexing times, and business results depend on many factors outside our control. No specific ranking, traffic level, or sales outcome is guaranteed.',
    },
    {
        title: 'Testing and Project Delivery',
        content: 'The completed work will be made available for client review in accordance with the agreed project scope. The client should review the deliverables, and report any issue that fall outside the agreed specifications before final acceptance. Final delivery arrangements, including transfer of files and access credentials, will be agreed for each project.',
    },
    {
        title: 'Warranty and Post-Delivery Support',
        content: 'Any post-delivery waranty or complimentary support period must be specified in the individual project agreement. Where provided, it generally covers reproducible defects in the delivered work that cause it to materially differ from the agreed specifications. It does not automatically cover new features, client modifications,third-party failures, or issues caused by changes outside our control.',
    },
    {
        title: 'Cancellation and Termination',
        content: 'Either party may request termination of a project by providing written notice. The parties should settle payment for work completed, approved expenses, and any other amounts due under their project agreement. Refunds, treatment of deposits, transfer of completed work, and any applicabe cancellation charges will be handled according to the agreed project terms and applicable law.',
    },
    {
        title: 'Confidentiality',
        content: 'Both parties should take reasonable steps to protect confidential business information, project materials, credentials, and other non-public information shared during the engagement. Confidential information should not be disclosed to unauthorised parties except where disclosure is required by law necessary to deliver the agreed services.',
    },
    {
        title: 'Limitation of Liability',
        content: 'To the extent permitted by applicable law, liability arising from the services will be limited as provided in the individual project agreement. We are not responsible for indirect losses, business interruptions, lost profits, or failures caused by third-party providers, inaccurate client-supplied materials, or circumstances beyond reasonable control.',
    },
    {
        title: 'Dispute Resolution',
        content: 'If a disagreement arises, both parties should first make reasonable efforts to resolve it through direct communication and good-faith discussion. If the matter cannot be resolved informally, the parties may pursue the appropriate legal remedies available under applicable law.',
    },
    {
        title: 'Changes to This Agreement',
        content: 'This general Service Agreement may be updated from time to time. Changes will be published on this page. Updates to this page will not automatically change the terms of an existing project agreement unless both parties agree to those changes in writing.',
    },
    {
        title: 'Governing Law',
        content: 'The applicable law and jurisdiction for an individual project should be identified in its written agreement. Where appropriate, parties may specify the laws of Kenya, subject to applicable legal requirements.',
    },
    {
        title: 'Contact Information',
        content: 'For questions about this Service Agreement or to discuss a project, please contact us using the details below.',
    },
];

export default function SeviceAgreement() {
    return (
        <PageLayout>
            <Head>
                <title>
                    Service Agreement | Luise Ogara
                </title>
                <meta
                    name="description"
                    content="Review the general service agreement covering website development, maintenance, SEO, hosting, and integration services by Luise Ogara."
                />
            </Head>

            <section className="bg-[#0B1F3A] py-14 text-[#F4F7FC] sm:py-20">
                <Container>
                    <div className="mx-auto max-w-4xl">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#4371AC]">
                            Legal Information
                        </p>

                        <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
                            Service Agreement
                        </h1>

                        <p className="text-sm text-[#AAB7C9]">
                            Last updated: November 30, 2026
                        </p>

                        <p className="mt-6 leading-8 text-[#AAB7C9]">
                            This document provides general service terms. Specific project requirements, prices, deadlines, and payment arrangements must be agreed upon separately in writing.
                        </p>

                        <div className="mt-10 space-y-8">
                            {sections.map((section, index) => (
                                <div key={section.title}>
                                    <h2 className="mb-3 text-xl font-semibold text-white">
                                        {index + 1}. {section.title}
                                    </h2>

                                    <p className="leading-8 text-[#AAB7C9]">
                                        {section.content}
                                    </p>
                                </div>
                            ))}

                            <div classNmae="rounded-xl border border-[#4371AC]/30 bg-[#0E2042] p-6">
                                <p className="mb-2 font-semibold text-white">
                                    Contact Details
                                </p>

                                <p className="text-[#AAB7C9]">
                                    Email: luiseogara.dev@gmail.com
                                </p>

                                <p className="text-[#AAB7C9]">
                                    Phone: +254 114 697 174
                                </p>

                                <p className="text-[#AAB7C9]">
                                    Location: Nairobi, Kenya
                                </p>
                            </div>

                            <div className="border-t border-white/10 pt-8">
                                <Link
                                    href="/"
                                    className="font-semibold text-[#4371AC] transition hover:text-white"
                                >
                                    ← Back to Home
                                </Link>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </PageLayout>
    );
}