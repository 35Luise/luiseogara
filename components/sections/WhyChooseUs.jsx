import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import AnimatedText from '../ui/AnimatedText';
import {
    FaUsers,
    FaMobileAlt,
    FaCheckCircle,
    FaShieldAlt,
    FaHeadset,
    FaChartLine,
} from 'react-icons/fa';

const reasons = [
    {
        number: '01',
        icon: FaUsers,
        title: 'Client-Focused Approach',
        description: 'We take time to understand your business, goals, and audience before recommending the right digital solutions.',
    },
    {
        number: '02',
        icon: FaMobileAlt,
        title: 'Modern & Responsive Design',
        description: 'We create websites that look great and work smoothly across desktops, tablets, and mobile devices.',
    },
    {
        number: '03',
        icon: FaCheckCircle,
        title: 'Quality & Attention to Detail',
        description: 'We focus on clean layouts, reliable functionality, and polished user experiences in every project.',
    },
    {
        number: '04',
        icon: FaShieldAlt,
        title: 'Performance & Security',
        description: 'We consider website speed, reliability and essential security practises to support a dependable online presence.',
    },
    {
        number: '05',
        icon: FaHeadset,
        title: 'Reliable Support',
        description: 'We provide ongoing assistance, maintenance and improvements to help keep your website running smoothly.',
    },
    {
        number: '06',
        icon: FaChartLine,
        title: 'Solutions That Grow With You',
        description: 'We build flexible digital solutions with your evolving business needs and future growth in mind.',
    },
];

export default function WhyChooseUs() {
    return (
        <section id="why-choose-us" className="bg-[#0E2042] py-16">
            <Container>
                <SectionHeading
                    eyebrow="Why Work With Us"
                    title="Choose Us"
                    description="We combine technical expertise, creativity, and a client-focused approach to deliver digital solutions that help businesses establish and grow their online presence."
                />

                <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {reasons.map((reason, index) => {
                        const Icon = reason.icon;

                        return (
                            <AnimatedText key={reason.number} delay={index * 0.1}>
                                <article className="group h-full rounded-2xl border border-white/10 bg-[#0B1F3A] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#4371AC]/50">
                                    <div className="mb-7 flex items-center justify-between">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#295287]/30 text-2xl text-[#4371AC] transition-colors group-hover:bg-[#295287] group-hover:text-white">
                                            <Icon />
                                        </div>

                                        <span className="text-sm font-semibold tracking-widest text-[#4371AC]">
                                            {reason.number}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-white">
                                        {reason.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-[#AAB7C9]">
                                        {reason.description}
                                    </p>
                                </article>
                            </AnimatedText>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}