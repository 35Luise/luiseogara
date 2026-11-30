import Head from 'next/head';
import Link from 'next/link';
import Container from '../../components/ui/Container';
import PageLayout from '../../components/layout/PageLayout';

const sections = [
    {
        title: 'Introduction',
        content: 'This Privacy Policy explains how Luise Ogara collects, uses, stores, and protects information when you visit this website or contact us about our services.',
    },
    {
        title: 'Information We Collect',
        content: 'We may collect personal information that you voluntarily provide through our contact form, Email, Whatsapp, or other communication channels. This may include your name, email address, phone number, project details, and any other information you choose to share.',
    },
    {
        title: 'How We Use Your Information',
        content: 'Information you provide may be used to respond to enquiries, discuss project requirements, prepare quotations, deliver requested services, provide support, and improve our website and services.',
    },
    {
        title: 'Contact Form and Email',
        content: 'When you submit the contact form, the information you provide may be processed through EmailJS and delivered to our designated email address. Please avoid submitting passwords, payment details, or other highly sensitive information through the contact form.',
    },
    {
        title: 'Cookies and Website Analytics',
        content: 'This website may use cookies or similar technologies to support website functionality, understand website performance, and improve the browsing experience. If analytics or other tracking tools are introduced, this policy should be updated to identify them and explain how they are used.',
    },
    {
        title: 'Sharing of Information',
        content: 'We do not sell your personal information. Information may be shared with service providers where necessary to operate the website, communicate with you, or deliver requested services. Such providers may process information according to their own privacy policies.',
    },
    {
        title: 'Data Storage and Security',
        content: 'Reasonable measures are taken to protect information against unauthorized access, loss, misuse, or disclosure. However, no method of transmitting or storing information online can be guaranteed to be completely secure.'
    },
    {
        title: 'Data Retention',
        content: 'Personal information is retained only for as long as reasonably necessary to respond to enquiries, maintain business records, provide services, meet legal obligations, or resolve disputes.',
    },
    {
        title: 'Your Privacy Rights',
        content: 'Depending on applicable law, you may have rights to request access to, correction of, deletion of, or restriction of the processing of your personal information. You may also object to certain uses of your information. You can submit a request using the contact details below.',
    },
    {
        title: 'Third-Party Websites',
        content: 'This website may contain links to third-party websites or services. We are not responsible for their privacy practises or content. Please review their privacy policies before providing personal information.'
    },
    {
        title: 'Children\'s Privacy',
        content: 'This website is not intended to knowingly collect personal information from children. If you believe a child has submitted personal information through this website, please contact us so that appropriate action can be taken.',
    },
    {
        title: 'Changes to This Policy',
        content: 'This Privacy Policy may be updated from time to time to reflect changes in our services, website practises, or legal requirements, Any updated version will be published on this page.',
    },
    {
        title: 'Contact Information',
        content: 'For questions, or requests relating to this Privacy Policy or your personal information, contact us using the details below.',
    },
];

export default function PrivacyPolicy() {
    return (
        <PageLayout>
            <Head>
                <title>
                    Privacy Policy | Luise Ogara
                </title>
                <meta
                    name="description"
                    content="Read the Privacy Policy for Luise Ogara's website and learn how personal information is collected, used, and protected."
                />
            </Head>

            <section className="bg-[#0B1F3A] py-14 text-[#F4F7FC] sm:py-20">
                <Container>
                    <div className="mx-auto max-w-4xl">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#4371AC]">
                            Legal Information
                        </p>

                        <h1 className="mb-4 text-4xl font-bold sm:text-5xl"> 
                            Privacy Policy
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