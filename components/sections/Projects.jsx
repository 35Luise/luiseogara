 import Container from '../ui/Container';
 import SectionHeading from '../ui/SectionHeading';
 import ProjectGrid from '../projects/ProjectGrid';
 import AnimatedText from '../ui/AnimatedText';

 const projects = [
    {
        title: 'NexuscaleAI',
        description: 'An AI-powered email marketing platform that creates targeted emails, automates follow-ups, tracks performance, analyzes meetings, and provides competitor insights and a community for growth.',
        image: '/assets/projects/tenx.png',
        website: 'https://nexuscale.ai',
    },
    {
        title: 'Sema Web App',
        description: 'A system to connect therapists and clients with live chat and video call features for communication between clients and therapists.',
        image: '/assets/projects/sema.png',
        website: 'https://semawebapp.com',
    },
    {
        title: 'Mwamba Rugby',
        description: 'Allows their fans to buy tickets to games, merchandise and pay for memberships. It also has a content management system for the admin to manage website content.',
        image: '/assets/projects/mwamba.png',
        website: 'https://mwambarugby.com',
    },
    {
        title: 'Fletvia',
        description: 'A global logistics platform that connects businesses with verified transport companies, freight forwarders, warehouses and custom agents.',
        image: '/assets/projects/fletvia.png',
        website: 'https://fletvia.com',
    },
    {
        title: 'SmartBuy',
        description: 'An e-commerce platform that allows customers to browse, compare, and purchase a variety of electronics, computers, accessories, and other consumer products online.',
        image: '/assets/projects/smartbuy.png',
        website: 'https://smartbuy.co.ke',
    },
    {
        title: 'Think Opal Development',
        description: 'A website for an organisation supporting East African social enterprises and impact-driven startups to create sustainable social, environmental, and economic value.',
        image: '/assets/projects/thinkopal.png',
        website: 'https://thinkopal-development.netlify.app',
    },
    {
        title: 'Siste\'s Kitchen',
        description: 'A website showcasing services like meal preps, in-door and outdoor catering and cooking classes.',
        image: '/assets/projects/sisteskitchen.png',
        website: 'https://sisteskitchen.netlify.app',
    },
    {
        title: 'Zero22 Thika',
        description: 'A gym website offering a wide variety of programs like weight loss, Strength training, Nutrition and Cardio training.',
        image: '/assets/projects/zero22.png',
        website: 'https://zero22thika.vercel.app',
    },
    {
        title: 'Trimart',
        description: 'An online retail platform offering a variety of products, including electronics, household essentials, groceries, and everyday consumer goods, with convenient online shopping and delivery services.',
        image: '/assets/projects/trimart.png',
        website: 'https://trimart.co.ke',
    },
    {
        title: 'Africa Tie Up Consultants',
        description: 'A website for a consultancy firm providing expert services to individuals and companies looking to invest in Kenya.',
        image: '/assets/projects/africatieup-consultants.png',
        website: 'https://www.africatieup-consultants.com',
    },
 ];

 export default function Projects() {
    return (
        <section id="projects" className="bg-[#0E2042] py-14">
            <Container>
                <SectionHeading
                    eyebrow="Portfolio"
                    title="Selected Projects"
                    description="Explore some of the websites we've worked on, designed to help businesses build their online presence and connect with their audiences."
                />

                
                <AnimatedText>
                    <ProjectGrid projects={projects} />
                </AnimatedText>
                
            </Container>
        </section>
    );
 }