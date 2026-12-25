import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import AnimatedText from '../ui/AnimatedText';
import {
    FaCode,
    FaTools,
    FaSearch,
    FaGlobe,
    FaPlug,
} from 'react-icons/fa';

const services = [
    {
        icon: FaCode,
        number: '01',
        title: 'Website Development',
        description: 'Modern, responsive, and user-friendly web applications designed to establish your online presence and support your business goals.',
        features: [
            'Business websites',
            'Corporate websites',
            'E-commerce stores',
            'Custom solutions, e.t.c',
        ],
    },
    {
        icon: FaTools,
        number: '02',
        title: 'Website Maintenance',
        description: 'Reliable website maintenance to keep your websites updated, functional, secure, and running smoothly.',
        features: [
            'Content updates',
            'Problem Resolutions',
            'Performance improvements',
            'Website Revamps',
        ],
    },
    {
        icon: FaSearch,
        number: '03',
        title: 'Search Engine Optimization',
        description: 'Improve your website\'s visibility in search engines(Google, Chrome, Microsoft Edge, Firefox, e.t.c) and make it easier for potential customers to discover your business.',
        features: [
            'On-page SEO(Optimising website content to help customers find you)',
            'Technical SEO basics(Involves improving how your website works behind the scenes)',
            'Search visibility improvements'
        ],
    },
    {
        icon: FaGlobe,
        number: '04',
        title: 'Hosting & Domain Setup',
        description: 'Get your website online with domain registration assistance, hosting configuration, and deployment support.',
        features: [
            'Domain setup(Connecting your website to a professional web address)',
            'Hosting configuration(Making your website accessible to visitors online)',
            'Website deployment(Making your website live)',
        ],
    },
    {
        icon: FaPlug,
        number: '05',
        title: 'API & Third-Party Integrations',
        description: 'Connect your website with external services and tools to introduce useful features and improve business workflows.',
        features: [
            'Payment integrations(Mpesa, Bank card, PesaPal, e.t.c)',
            'Contact and email services',
            'SMS Services(Integrating SMS providers to send notifications and verification codes)',
            'AI Integration(Connecting websites to AI services for chatbots and automated assistance)',
            'Shipping, Bookings, Currency Exchange, e.t.c'
        ],
    },
];

export default function Services() {
    return (
        <section id="services" className="bg-[#0B1F3A] py-14">
            <Container>
                <SectionHeading
                    eyebrow="How We Can Help"
                    title="Our Services"
                    description="From building your website to keeping it secure, updated, and performing well, we provide practical digital solutions to support your business."
                />

                <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <AnimatedText key={service.number} delay={index * 0.1}>
                                <article className="group h-full rounded-2xl border border-white/10 bg-[#0E2042] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#4371AC]/50">
                                    <div className="mb-7 flex items-center justify-between">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#295287]/30 text-2xl text-[#4371AC] transition-colors group-hover:bg-[#295287] group-hover:text-white">
                                            <Icon />
                                        </div>

                                        <span className="text-sm font-semibold tracking-widest text-[#4371AC]">
                                            {service.number}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-white">
                                        {service.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-[#AAB7C9]">
                                        {service.description}
                                    </p>

                                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-3 text-sm text-[#AAB7C9]">
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#4371AC]" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            </AnimatedText>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}