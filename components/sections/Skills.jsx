 import Container from '../ui/Container';
 import SectionHeading from '../ui/SectionHeading';
 import AnimatedText from '../ui/AnimatedText';

 const skillCategories = [
    {
        number: '01',
        title: 'Frontend Development',
        description: 'Building responsive, Interactive, and user-friendly web interfaces.',
        skills: [
            'HTML5',
            'CSS3',
            'JavaScript',
            'React',
            'Next.js',
            'Tailwind CSS',
            'Bootstrap',
            'SASS',
            'jQuery',
        ],
    },
    {
        number: '02',
        title: 'Backend & Databases',
        description: 'Developing server-side functionality and working with data.',
        skills: [
            'Node.js',
            'Express.js',
            'MongoDB',
            'PostgreSQL',
            'Database Management',
            'REST APIs',
        ],
    },
    {
        number: '03',
        title: 'ICT & Technical Support',
        description: 'Supporting, maintaining, and troubleshooting computer systems.',
        skills: [
            'Hardware Installation',
            'Software Configuration',
            'Computer Maintenance',
            'Technical Support',
            'System Security',
            'Troubleshooting',
        ],
    },
    {
        number: '04',
        title: 'Creative and Professional Skills.',
        description: 'Combining technical knowledge, creativity, and effective project collaboration.',
        skills: [
            'Graphic Design',
            'Project Management',
        ],
    },
 ];

 export default function Skills() {
    return (
        <section id="skills" className="bg-[#0E2042] py-16">
            <Container>
                <SectionHeading 
                    eyebrow="What I work with"
                    title="Skills & Expertise"
                    description="A combination of web development technologies, IT knowledge, and practical problem-solving skills."
                />

                <div className="grid gap-7 md:grid-cols-2">
                    {skillCategories.map((category, index) => (
                        <AnimatedText key={category.number} delay={index * 0.1}>
                            <article className="h-full rounded-2xl border border-white/10 bg-[#0B1F3A] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#4371AC]/50 sm:p-8">
                                <div className="mb-6 flex items-center justify-between">
                                    <span className="text-sm font-semibold tracking-widest text-[#4371AC]">
                                        {category.number}
                                    </span>
                                    <span className="h-px w-12 bg-[#4371AC]/50" />
                                </div>

                                <h3 className="text-xl font-bold text-white sm:text-2xl">
                                    {category.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#AAB7C9]">
                                    {category.description}
                                </p>

                                <div className="mt-7 flex flex-wrap gap-3">
                                    {category.skills.map((skill) => (
                                        <span key={skill} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-[#F4F7FC] transition-colors hover:border-[#4371AC]/50 hover:bg-[#295287]/30">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        </AnimatedText>
                    ))}
                </div>
            </Container>
        </section>
    );
 }