import Link from 'next/link';
import SocialLinks from '../ui/SocialLinks';

const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
];

const serviceLinks = [
    { name: 'Website Development', href: '#services' },
    { name: 'Website Maintenance', href: '#services' },
    { name: 'Search Engine Optimization', href: '#services' },
    { name: 'Hosting & Domain Setup', href: '#services' },
    { name: 'API & Business Integrations', href: '#services' },
];

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#08182D]">
            <div className="mx-auto max-w-[1200px] px-6 py-12">
                <div className="flex flex-col justify-between gap-10 md:flex-row">
                    {/* Brand */}
                    <div className="max-w-sm">
                        <Link
                            href="#home"
                            className="text-2xl font-bold text-white"
                        >
                            <img
                                src="/assets/images/logo2.png"
                                alt="Logo"
                                className="w-12 h-12"
                            />
                        </Link>
                        <p className="mt-4 text-sm leading-7 text-[#AAB7C9]">
                            Crafting websites with precision and passion.
                            Building modern digital experiences that help businesses grow.
                        </p>
                        <div className="mt-5">
                            <SocialLinks />
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="mb-5 font-semibold text-white">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            {footerLinks.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-[#AAB7C9] transition-colors hover:text-white">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="mb-5 font-semibold text-white">
                            Our Services
                        </h3>

                        <ul className="space-y-3">
                            {serviceLinks.map((service) => (
                                <li key={service.name}>
                                    <Link
                                        href={service.href}
                                        className="text-sm text-[#AAB7C9] transition-colors hover:text-white"
                                    >
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-5 font-semibold text-white">
                            Get in touch
                        </h3>

                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="mailto:luiseogara.dev@gmail.com"
                                    className="text-sm text-[#AAB7C9] transition-colors hover:text-white"
                                >
                                    luiseogara.dev@gmail.com
                                </a>
                            </li>

                            <li>
                                <a
                                    href="tel:0114697174"
                                    className="text-sm text-[#AAB7C9] transition-colors hover:text-white"
                                >
                                    +254 114 697 174
                                </a>
                            </li>

                            <li
                                className="text-sm text-[#AAB7C9]"
                            >
                                Nairobi, Kenya
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="mb-5 font-semibold text-white">
                            Legal
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/legal/terms-and-conditions"
                                    className="text-sm text-[#AAB7C9] transition-colors hover:text-white"
                                >
                                    Terms & Conditions
                                </Link>
                            </li>

                            <li>
                                <Link href="/legal/privacy-policy"
                                    className="text-sm text-[#AAB7C9] transition-colors hover:text-white"
                                >
                                    Privacy Policy
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/legal/cookie-policy"
                                    className="text-sm text-[#AAB7C9] transition-colors hover:text-white"
                                >
                                    Cookie Policy
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/legal/disclaimer"
                                    className="text-sm text-[#AAB7C9] transition-colors hover:text-white"
                                >
                                    Disclaimer
                                </Link>
                            </li>

                            <li>
                                {/*
                                <Link
                                    href="/legal/service-agreement"
                                    className="text-sm text-[#AAB7C9] transition-colors hover:text-white"
                                >
                                    Service Agreement
                                </Link>
                                */}
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-white/10 pt-6 text-center">
                            <p className="text-sm text-[#AAB7C9]">
                                © {new Date().getFullYear()} Luise Ogara. All rights reserved.
                            </p>
                </div>
            </div>
        </footer>
    );
}