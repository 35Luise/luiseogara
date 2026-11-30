import Link from 'next/link';

export default function Button({
    children,
    href,
    variant = 'primary',
    className = '',
    ...props
}) {
    const baseStyles = 'inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-300';
    const variants = {
        primary: 'bg-[#295287] text-white hover;bg-[#4371AC] hover:-translate-y-1',
        secondary: 'border border-[#4371AC] text-white hover:bg-[#295287]',
        outline: 'border border-white/20 text-[#AAB7C9] hover:border-[#4371AC] hover:text-white',
    };
    const styles = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

    if (href) {
        return (
            <Link href={href} className={styles} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button className={styles} {...props}>
            {children}
        </button>
    );
}