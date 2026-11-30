import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import AnimatedText from '../ui/AnimatedText';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
    {
        name: 'Client Name',
        role: 'Client / Business Owner',
        feedback: 'Your client feedback will appear here once you have a genuine testimonial.'
    },
    {
        name: 'Client Name',
        role: 'Client / Business Owner',
        feedback: 'Genuine client experience',
    },
    {
        name: 'Client Name',
        role: 'Client / Business Owner',
        feedback: 'Genuine client feedback',
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="bg-[#0B1F3A] py-24">
            <Container>
                <SectionHeading
                    eyebrow="Client Feedback"
                    title="What people say"
                    description="Feedback and experiences from people I've had the opportunity to work with."
                />

                <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <AnimatedText key={index} delay={index * 0.1}>
                            <article className="h-full rounded-2xl border border-white/10 bg-[#0E2042] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#4371AC]/50">
                                <FaQuoteLeft className="text-3xl text-[#4371AC]" />

                                <p className="mt-6 min-h-[110px] text-sm leading-7 text-[#AAB7C9]">
                                    {testimonial.feedback}
                                </p>

                                <div className="mt-7 border-t border-white/10 pt-5">
                                    <h3 className="font-semibold text-white">
                                        {testimonial.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-[#4371AC]">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </article>
                        </AnimatedText>
                    ))}
                </div>
            </Container>
        </section>
    );
}