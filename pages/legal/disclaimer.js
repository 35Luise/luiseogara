import Head from 'next/head';
import Link from 'next/link';
import Container from '../../components/ui/Container';
import PageLayout from '../../components/layout/PageLayout';

const sections = [
    {
        title: 'General Information',
        content: 'The information provided on this website is for general information and business purposes. While reasonable efforts are made to keep the information accurate and up to date, no guarantee is given that all content is complete, accurate, or current.'
    },
    {
        title: 'No Professional Advice',
        content: 'Content on this website should not be treated as legal, financial, technical, or other professional advice. You should seek appropriate professional guidance before making decisions based on information published here.',
    },
    {
        title: 'Services and Project Information',
        content: 'Descriptions of website development, maintenance, search engine optimization, hosting setup, and integrations are provided to explain the services offered. The exact scope, deliverables, timelines, and fees for any project wil be agreed upon separately with the client.',
    },
    {
        title: 'No guarantee of Results',
        content: 'Website performance, search engine rankings, traffic, conversions, and business outcomes can depend on factors outside our control. We do not guarantee specific search rankings, traffic levels, sales, or other business results.',
    },
    {
        title: 'External Links',
        content: 'This website may contain links to external websites or services for convenience or reference. We do not control and are not responsible for the content, availability, security, or practises of third-party websites.',
    },
    {
        title: 'Third-Party Tools and Services',
        content: 'Projects may involve third-party platforms, software, hosting providers, APIs, plugins, or other services. Their availability, terms, pricing, and performance are controlled by their respective providers.',
    },
    {
        title: 'Limitation of Liablity',
        content: 'To the extent permitted by applicable law, we are not liable for losses, or damages arising from reliance on website content, temporary website unavailability, third-party services, or circumstances beyond our reasonable control.',
    },
    {
        title: 'Intellectual Property',
        content: 'Unless otherwise stated, website text, branding, design elements, and original materials are protected by applicable property laws. They may not be copied, republished, or commercially used without permission.',
    },
    {
        title: 'Changes to This Disclaimer',
        content: 'This Disclaimer may be updated at any time to reflect changes to the website, services, or applicable requirements. Updated content will be published on this page.',
    },
    {
        title: 'Contact Information',
        content: 'If you have questions about this Disclaimer or information on this website. please contact us using the details below.',
    },
];

export default function Disclaimer() {
    return (
        <PageLayout>
            <Head>
                <title>
                    Disclaimer | Luise Ogara
                </title>
                <meta
                    name="description"
                    content="Read the Disclaimer for Luise Ogara's website, including information about services, external links, and limitations."
                />
            </Head>

            <section
                className="bg-[#0B1F3A] py-14 text-[#F4F7FC] sm:py-20"
            >
                <Container>
                    <div className="mx-auto max-w-4xl">
                        <p
                            className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#4371AC]"
                        >
                            Legal Information
                        </p>

                        <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
                            Disclaimer
                        </h1>

                        <p className="text-sm text-[#AAB7C9]">
                            Last updated: November 29, 2026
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

                            <div
                                className="rounded-xl border border-[#4371AC]/30 bg-[#0E2042] p-6"
                            >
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