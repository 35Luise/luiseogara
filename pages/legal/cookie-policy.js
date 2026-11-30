import Head from 'next/head';
import Link from 'next/link';
import Container from '../../components/ui/Container';
import PageLayout from '../../components/layout/PageLayout';

const sections = [
    {
        title: 'Introduction',
        content: 'This Cookie Policy explains how Luise Ogara\'s website may use cookies and similar technologies when you visit the website.',
    },
    {
        title: 'What Are Cookies?',
        content: 'Cookies are small text files stored on your device by websites you visit. They help websites remember certain information, maintain functionality, and understand how visitors interact with their pages.',
    },
    {
        title: 'How We May Use Cookies',
        content: 'Cookies may be used to support essential website functionality, remember preferences, improve website performance, and understand visitor activity. The specific cookies used depend on the technologies and services enabled on this website.',
    },
    {
        title: 'Types of Cookies',
        content: 'Essential cookies support basic website operations. Preference cookies remember choices such as settings. Analytics cookies help us understand how visitors use the website. Marketing cookies, if introduced, may be used to measure or personalize advertising.',
    },
    {
        title: 'Third-Party Cookies',
        content: 'Some services integrated into the website may place their own cookies or use similar tracking technologies. These may include analytics, embedded content, or other third-party services. Their use is governed by the relevant providers\' privacy policies.',
    },
    {
        title: 'Managing Cookies',
        content: 'You can manage or delete cookies through your browser settings. Most browsers allow you to block cookies or receive a notification before they are stored. Blocking certain cookies may affect how parts of the website function.',
    },
    {
        title: 'Cookie Consent',
        content: 'Where applicable law requires consent before non-essential cookies are used, appropriate consent should be obtained before those cookies are placed on your device. You may withdraw or change your consent where a consent mechanism is provided.',
    },
    {
        title: 'Changes to This Policy',
        content: 'This Cookie Policy may be updated to reflect changes in website functionality, the services we use, or applicable legal requirements. Any updates will be published on this page.',
    },
    {
        title: 'Contact Information',
        content: 'If you have questions about this Cookie Policy or how cookies are used on this website, please contact us using the details below.',
    },
];

export default function CookiePolicy() {
    return (
        <PageLayout>
            <Head>
                <title>
                    Cookie Policy | Luise Ogara
                </title>
                <meta 
                    name="description"
                    content="Learn about cookies and similar technologies that may be used on Luise Ogara\'s website."
                />
            </Head>

            <section
                className="bg-[#0B1F3A] py-14 text-[#F4F7FC] sm:py-20"
            >
                <Container>
                    <div className="mx-auto max-w-4xl">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#4371AC]">
                            Legal Information
                        </p>

                        <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
                            Cookie Policy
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

                            <div className="rounded-xl border border-[#4371AC]/30 bg-[#0E2042] p-6">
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