import Container from '../ui/Container';
import Button from '../ui/Button';
import AnimatedText from '../ui/AnimatedText';
import SocialLinks from '../ui/SocialLinks';

export default function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#0B1F3A] py-14"
        >
            {/* Background Decoration */}
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#295287]/20 blur-[120px]" />
            <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[#4371AC]/10 blur-[120px]" />

            <Container>
                <div className="grid items-center gap-16 lg:grid-cols-2">
                    {/* Introduction */}
                    <div className="relative z-10"> 
                        <AnimatedText>
                            <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#4371AC]">
                                Welcome to my Portfolio
                            </p>
                        </AnimatedText>
                        <AnimatedText delay={0.1}>
                            <h1 className="text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
                                Hello, I'm
                                <span className="mt-2 block text-[#4371AC]"> Luise Ogara.</span>
                            </h1>
                        </AnimatedText>
                        <AnimatedText delay={0.2}>
                            <h2 className="mt-6 text-xl font-semibold text-[#F4F7FC] sm:text-2xl">
                                Full Stack Web Developer
                            </h2>
                        </AnimatedText>
                        <AnimatedText delay={0.3}>
                            <p className="mt-6 max-w-xl text-base leading-8 text-[#AAB7C9] sm:text-lg">
                                Building modern, responsive and user-friendly web applications that help businesses establish their online presence and create meaningful digital experiences.
                            </p>
                        </AnimatedText>

                        {/* Action Buttons */}
                        <AnimatedText delay={0.4}>
                            <div className="mt-9 flex flex-wrap gap-4">
                                <Button href="#projects">
                                    View My Work
                                    <span className="ml-2"> &rarr;</span>
                                </Button>
                                <Button href="#contact" variant="secondary">
                                     Let's Talk
                                </Button>
                            </div>
                        </AnimatedText>

                        {/* Social Links */}
                        <AnimatedText delay={0.5}>
                            <div className="mt-10">
                                <p className="mb-4 text-sm text-[#AAB7C9]">
                                    Find me on
                                </p>
                                <SocialLinks />
                            </div>
                        </AnimatedText>
                    </div>

                    {/* Visual Element */}
                    <AnimatedText delay={0.3} className="relative">
                        <div className="relative mx-auto aspect-square w-full max-w-lg overflow-hidden rounded-3xl border border-[#4371AC]/20 bg-[#0E2042] shadow-2xl">
                            <div className="absolute inset-0">
                                <img
                                    src="/assets/images/service-image.png"
                                    alt="An image showcasing the services Luise Ogara offers"
                                    className="h-full w-full object-contain"
                                />
                            </div>
                        </div>
                    </AnimatedText>
                </div>
            </Container>
        </section>
    );
}