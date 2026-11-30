import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import AnimatedText from '../ui/AnimatedText';
import Button from '../ui/Button';

export default function About() {
    return (
        <section id="about" className="bg-[#0E2042] py-14">
            <Container>
                <SectionHeading eyebrow="Get to know"
                    title="About Me"
                    description="A little about my journey, my approach, and what drives me as a developer."
                />

                <div className="grid items-center gap-14 lg:grid-cols-2">
                    <AnimatedText>
                        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center overflow-hidden rounded-3xl border border-[#4371AC]/30 bg-gradient-to-br from-[#0B1F3A] via-[#0E2042] to-[#0B1F3A] shadow-2xl">
                            {/* Background Glow */}
                            <div className="absolute h-64 w-64 rounded-full bg-[#295287]/40 blur-[100px]" />

                            {/* Decorative Rings */}
                            <div className="absolute h-72 w-72 rounded-full ml-2 border border-[#4371AC]" />

                            {/* Monogram Card */}
                            <div className="relative z-10 flex h-48 w-48 flex-col ml-2 items-center justify-center rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl">
                                <span className="text-8xl font-bold tracking-tight text-white">
                                    LO<span className="text-[#4371AC]">.</span>
                                </span>

                                <div className="mt-4 h-1 w-16 rounded-full bg-[#4371AC]" />

                                <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#AAB7C9]">
                                  Web Developer
                                </p>
                            </div>

                            {/* Floating Accent */}
                            <div className="absolute right-8 top-10 h-3 w-3 rounded-full bg-[#4371AC] shadow-[0_0_20px_#4371AC]" />
                            <div className="absolute bottom-10 left-8 h-2 w-2 rounded-full bg-[#4371AC]/70" />
                             <p className="mt-4 text-xs uppercase tracking-[0.25em] font-bold ml-4 text-[#AAB7C9]">
                                Creativity Meets Technology
                            </p>
                        </div>
                    </AnimatedText>
                    <AnimatedText delay={0.2}>
                        <div>
                            <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                                Turning ideas into meaningful digital experiences.
                            </h3>

                            <p className="mt-6 text-base leading-8 text-[#AAB7C9]">
                                I'm Luise Ogara, a Full Stack Web Developer passionate about building modern, responsive, and user-friendly web applications. I enjoy transforming ideas into practical digital solutions that help businesses establish and strengthen their online presence.
                            </p>

                            <p className="mt-5 text-base leading-8 text-[#AAB7C9]">
                                My journey in web development has allowed me to work with technologies such as HTML, CSS, JavaScript, React and Next.js. I'm continually expanding my knowledge and improving my ability to build reliable, accessible, and scalable web experiences.
                            </p>

                            <p className="mt-5 text-base leading-8 text-[#AAB7C9]">
                                Beyond writing code, I value creativity, problem-solving, continuous learning, and understanding the needs behind every project. My goal is to create digital experiences that are not only visually appealing but genuinely useful.
                            </p>

                            <div className="mt-8">
                                <Button href="#contact">
                                    Let's Work Together
                                    <span className="ml-2">&rarr;</span>
                                </Button>
                            </div>
                        </div>
                    </AnimatedText>
                </div>
            </Container>
        </section>
    );
}