import Container from '../ui/Container';
import  SectionHeading from '../ui/SectionHeading';
import AnimatedText from '../ui/AnimatedText';

const experiences = [
    {
        role: 'IT Intern',
        company: 'Kenya Forestry Research Institute (KEFRI)',
        period: 'January 2023 - December 2023',
        responsibilities: [
            'Provided technical support to users, addressing hardware and software issues.',
            'Performed routine computer system maintenance, including updates and patches.',
            'Ensured systems were configured according to organisational standards and user requirements.',
            'Supported database management, including data entry and backups.',
            'Assisted in implementing security measures to protect IT Infrastructure.',
            'Maintained records of system configurations, troubleshooting logs, and user support activities.',
        ],
    },
    {
        role: 'IT Intern',
        company: 'Ministry of Information, Communications & The Digital Economy (MIC-DE)',
        period: 'January 2022 - December 2022',
        responsibilities: [
            'Assisted in monitoring system performance and security.',
            'Helped install and configure software applications and hardware devices.',
            'Provided help desk support for computer systems.',
            'Assisted in preparing reports on system performance, issues and improvements.'
        ],
    },
    {
        role: 'Freelance Web Developer',
        company: 'Independent Projects',
        period: 'Ongoing',
        description: 'Developing websites and practical web solutions while continuously improving my technical skills.',
        responsibilities: [
            'Build responsive websites using modern web technologies.',
            'Work on website improvements, maintenance, and user experience.',
            'Explore practical solutions to real-world business needs.',
        ],
    },
];

export default function Experience() {
    return (
        <section id="experience" className="bg-[#0B1F3A] py-24">
            <Container>
                <SectionHeading eyebrow="Professional Journey" title="Experience" description="Practical IT Experience gained through internship programmes in reputable government institutions." />

                <div className="mx-auto max-w-4xl">
                    {experiences.map((experience, index) => (
                        <AnimatedText key={experience.company} delay={index * 0.15}>
                            <article className="relative mb-8 rounded-2xl border border-white/10 bg-[#0E2042] p-7 transition-all duration-300 hover:border-[#4371AC]/50 sm:p-9">
                                <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                    <div>
                                        <h3 className="text-xl font-bold text-white sm:text-2xl">
                                            {experience.role}
                                        </h3>
                                        <p className="mt-2 font-medium leading-7 text-[#4371AC]">
                                            {experience.company}
                                        </p>
                                    </div>

                                    <span className="w-fit rounded-full border border-[#4371AC]/30 bg-[#295287]/20 px-4 py-2 text-xs font-medium text-[#AAB7C9]">
                                        {experience.period}
                                    </span>
                                </div>
                                
                                {experience.description && (
                                    <p className="mb-6 text-sm leading-7 text-[#AAB7C9]">
                                        {experience.description}
                                    </p>
                                )}
                                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                                    Key Responsibilities
                                </h4>

                                <ul className="space-y-3">
                                    {experience.responsibilities.map((item) => (
                                        <li key={item}
                                            className="flex items-start gap-3 text-sm leading-7 text-[#AAB7C9]"
                                        >
                                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#4371AC]" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </AnimatedText>
                    ))}
                </div>
            </Container>
        </section>
    );
}