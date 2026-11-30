import {
    FaLinkedinIn,
    FaWhatsapp,
    FaPhone,
    FaInstagram,
    FaXTwitter,
    FaEnvelope,
} from 'react-icons/fa6';

const socialLinks = [
    {
        name: 'LinkedIn',
        href: 'https://www.linkedin.com/in/luise-ogara-38a9a123b',
        icon: FaLinkedinIn,
    },
    {
        name: 'Whatsapp',
        href: 'https://wa.me/254114697174',
        icon: FaWhatsapp,
    },
    {
        name: 'Phone',
        href: 'tel:+254114697174',
        icon: FaPhone,
    },
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/lui_webdev',
        icon: FaInstagram,
    },
    {
        name: 'X',
        href: 'https://x.com/LuiseOgara',
        icon: FaXTwitter,
    },
    {
        name: 'Email',
        href: 'mailto:luiseogara.dev@gmail.com',
        icon: FaEnvelope,
    },
];

export default function SocialLinks({ className = '' }) {
    return (
        <div className={`flex flex-wrap items-center gap-4 ${className}`}>
            {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                    <a
                        key={social.name}
                        href={social.href}
                        target={social.name === 'Phone' || social.name === 'Email' ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#AAB7C9] transition-all duration-300 hover:-translate-y-1 hover:border-[#4371AC] hover:bg-[#295287] hover:text-white"
                    >
                        <Icon size={19} />
                    </a>
                );
            })}
        </div>
    );
}