import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import AnimatedText from '../ui/AnimatedText';
import ContactForm from '../forms/ContactForm';
import {
    FaEnvelope,
    FaPhone,
    FaWhatsapp,
    FaMapMarkerAlt,
    FaMapMarker,
} from 'react-icons/fa';

const contactDetails = [
    {
        icon: FaEnvelope,
        label: 'Email',
        value: 'luiseogara.dev@gmail.com',
        href: 'mailto:luiseogara.dev@gmail.com'
    },
    {
        icon: FaPhone,
        label: 'Phone',
        value: '+254 114 697 174',
        href: 'tel:+254114697174',
    },
    {
        icon: FaWhatsapp,
        label: 'Whatsapp',
        value: 'Chat with me',
        href: 'https://wa.me/254114697174'
    },
    {
        icon: FaMapMarkerAlt,
        label: 'Location',
        value: 'Nairobi, Kenya',
        href: null,
    },
];

export default function Contact() {
    return (
        <section id="contact" className="bg-[#0E2042] py-14">
            <Container>
                <SectionHeading
                    eyebrow="Get in touch"
                    title="Let's Work Together"
                    description="Have a project in mind or need help with your website? We'd be glad to hear from you. Let's discuss how we can bring your ideas to life."
                />

                <div className="grid gap-12 lg:grid-cols-2">
                    <AnimatedText>
                        <div>
                            <h3 className="text-2xl font-bold text-white">
                                Let's start a conversation
                            </h3>

                            <p className="mt-5 max-w-lg text-base leading-8 text-[#AAB7C9]">
                                Whether you're looking to build a new website, improve an existing one, or discuss a digital project, feel free to reach out through any of the contact options below.
                            </p>

                            <div className="mt-9 space-y-6">
                                {contactDetails.map((detail) => {
                                    const Icon = detail.icon;

                                    return (
                                        <div key={detail.label} className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#295287]/30 text-xl text-[#4371AC]">
                                                <Icon />
                                            </div>

                                            <div>
                                                <p className="text-sm text-[#AAB7C9]">
                                                    {detail.label}
                                                </p>

                                                {detail.href ? (
                                                    <a 
                                                        href={detail.href} 
                                                        target={detail.label === 'WhatsApp' ? '_blank' : undefined}
                                                        rel="noopener noreferrer"
                                                        className="mt-1 text-sm font-semibold text-white transition-colors hover:text-[#4371AC]"
                                                    >
                                                        {detail.value}
                                                    </a>
                                                ) : (
                                                    <p className="mt-1 text-sm font-semibold text-white">
                                                        {detail.value}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </AnimatedText>

                    <AnimatedText delay={0.2}>
                        <div className="rounded-2xl border border-white/10 bg-[#0B1F3A] p-7 sm:p-9">
                            <h3 className="mb-7 text-2xl font-bold text-white">
                                Send a Message
                            </h3>

                            <ContactForm />
                        </div>
                    </AnimatedText>
                </div>
            </Container>
        </section>
    );
}