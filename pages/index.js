import Head from 'next/head';
import PageLayout from '../components/layout/PageLayout';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Skills from '../components/sections/Skills';
import Services from '../components/sections/Services';
import Projects from '../components/sections/Projects';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact';
import WhyChooseUs from '../components/sections/WhyChooseUs';

export default function Home() {
    return (
        <>
            <Head>
                <title>Luise Ogara | Full Stack Web Developer</title>
                <meta
                    name="description"
                    content="Luise Ogara - Full Stack Web Developer crafting modern, responsive and scalable web experiences."
                />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1.0"
                />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

        
            {/* Portfolio Sections */}
            <PageLayout>
                <Hero />
                <About />
                <Experience />
                {/* <Skills /> */}
                <Services />
                <WhyChooseUs/>
                <Projects />
                {/* <Testimonials /> */}
                <Contact />
            </PageLayout>
            
        </>
    );
}