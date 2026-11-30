import { useState } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes } from 'react-icons/fa';

const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#0B1F3A]/90 backdrop-blur-lg">
            <nav className="relative mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5">
                {/* Logo */}
                <Link 
                    href="#home" 
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-bold tracking-wide text-white"
                    >
                         <img
                            src="/assets/images/logo2.png"
                            alt="Logo"
                            className="w-12 h-12"
                         />
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden items-center gap-7 lg:flex">
                    {navigation.map((item) => (
                        <li key={item.name}>
                            <Link href={item.href} className="text-sm font-medium text-[#AAB7C9] transition-colors duration-300 hover:text-white">
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Desktop Contact Button */}
                <Link href="#contact" className="hidden rounded-lg bg-[#295287] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4371AC] lg:block">
                    Let's Talk
                </Link>

                {/* Mobile Menu Button */}
                <button 
                    type="button" 
                    onClick={() => setIsOpen(!isOpen)} 
                    className="text-xl text-white lg:hidden" 
                    aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} 
                    aria-expanded={isOpen}
                >
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Mobile Navigation */}
                <div
                    className={`${isOpen ? 'block' : 'hidden'} absolute left-0 top-full w-full border-t border-white/10 bg-[#0B1F3A] px-6 shadow-xl lg:hidden`}
                >
                    <ul className="flex flex-col gap-5">
                        {navigation.map((item) => (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-sm font-medium text-[#AAB7C9] transition-colors hover:text-white"
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <Link
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="mt-6 block rounded-lg bg-[#295287] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#4371AC]"
                    >
                        Let's Talk
                    </Link>
                </div>
            </nav>
        </header>
    );
}