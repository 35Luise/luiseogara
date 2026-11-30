import Head from 'next/head';
import Link from 'next/link';
import Container from '../../components/ui/Container';
import PageLayout from '../../components/layout/PageLayout';

const terms = [
    {
        title: '1. Introduction',
        content: 'Welcome to Luise Ogara\'s website. These terms and conditions govern your access to and use of this website. By accessing or using this website, you agree to comply with these terms. If you do not agree, please discontinue using the website.'
    },
    {
        title: '2. Website Use',
        content: 'You agree to use this website only for lawful purposes. You must not use it in any way that could damage the website, interfere with its operation, compromise its security, or restrict other visitors from accessing it.'
    },
    {
        title: '3. Services',
        content: 'We provide digital services that may include website development, website maintenance, search engine optimization, hosting and domain setup, and API or third-party integrations. Information presented on this website is for general informational purposes. Specific project requirements, deliverables, timelines, and service conditions will be agreed upon separately with each client.'
    },
    {
        title: '4. Project Agreements and Payments',
        content: 'Project pricing, payment schedules, deposits, milestones, and delivery timelines will be communicated and agreed upon before work begins. Any deposit or advance payment requirements will be specified in the relevant project agreement or quotation. Additional work outside the agreed scope may attract additional charges.'
    },
    {
        title: '5. Intellectual Property',
        content: 'Unless otherwise stated, the content, branding, graphics, text, and other materials on this website belong to Luise Ogara or their respective owners and are protected by applicable intellectual property laws. You may not reproduce, distribute, modify, or commercially exploit website content without appropriate permission. Ownership and usage rights for commisioned client work will be determined by the applicable project agreement.'
    },
    {
        title: '6. Client responsibilities',
        content: 'Clients are responsible for providing accurate project information, necessary content, feedback, approvals, and access credentials required for their projects. Delays in providing these materials may affect agreed project timelines. Clients must also ensure they have the necessary rights and permissions for materials supplied to us.'
    },
    {
        title: '7. Third-Party Services and External Links',
        content: 'Our website or services may include links to external websites, platforms, APIs, hosting providers, or other third-party services. These services are operated independently, and we are not responsible for their content, availability, security, or policies. Your use of third-party services is subject to their respective terms and conditions.',
    },
    {
        title: '8. Limitation of Liability',
        content: 'To the extent permitted by applicable law, we shall not be liable for indirect, incidental, or consequential losses arising from your use of this website or reliance on Information provided through it. Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited by law.',
    },
    {
        title: '9. Privacy',
        content: 'We respect your privacy and handle personal information in accordance with our Privacy Policy. By using this website, you acknowledge that you should review the Privacy Policy to understand how information submitted through the website may be collected and used.',
    },
    {
        title: '10. Changes to These Terms',
        content: 'We reserve the right to update or modify these Terms and Conditions when necessary. Changes will be published on this page, together with an updated revision date. Continued use of the website after changes are published constitutes acceptance of the revised terms, to the extent permitted by applicable law.'
    },
    {
        title: '11. Governing Law',
        content: 'These terms shall be interpreted in accordance with the applicable laws of Kenya, without disregarding any mandatory consumer protection or other legal rights that may apply in your country of residence.',
    },
    {
        title: '12. Contact Information',
        content: 'If you have questions about These Terms and Conditions, you can contact us through luiseogara.dev@gmail.com or by using the contact form available on this website.'
    },
];

export default function TermsAndConditions() {
    return (
        <>
            <Head>
                <title>
                    Terms & Conditions | Luise Ogara
                </title>
                <meta
                    name="description"
                    content="Read the Terms and Conditions governing the use of Luise Ogara's website and digital services."
                />
            </Head>

            <PageLayout>
                <section className="bg-[#0B1F3A] py-20">
                    <Container>
                        <div className="mx-auto max-w-4xl">
                            <div className="mb-12">
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#4371AC]">
                                    Legal Information
                                </p>

                                <h1 className="text-4xl font-bold text-white md:text-5xl">
                                    Terms & Conditions
                                </h1>

                                <p className="mt-5 text-sm text-[#AAB7C9]">
                                    Last updated: November 29, 2026
                                </p>

                                <p className="mt-6 leading-8 text-[#AAB7C9]">
                                    These Terms and Conditions explain the rules and guidelines governing your use of our website and digital services. Please read them carefully.
                                </p>
                            </div>

                            {terms.map((term) => (
                                <article key={term.title}>
                                    <h2 className="mb-1 mt-2 text-xl font-semibold text-white">
                                        {term.title}
                                    </h2>

                                    <p className="text-sm leading-8 text-[#AAB7C9]">
                                        {term.content}
                                    </p>
                                </article>
                            ))}
                        </div>

                        <div className="mt-16 border-t border-white/10 pt-8">
                            <Link
                                href="/"
                                className="text-sm font-semibold text-[#4371AC] transition-colors hover:text-white"
                            >
                                 ← Back to Homepage
                            </Link>
                        </div>
                    </Container>
                </section>
            </PageLayout>
        </>
    );
}