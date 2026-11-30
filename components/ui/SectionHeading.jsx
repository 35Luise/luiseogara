export default function SectionHeading({
    eyebrow,
    title,
    description,
    align = 'center',
    className = '',
}) {
    const alignment = {
        center: 'text-center mx-auto',
        left: 'text-left',
    };

    return (
        <div className={`max-w-2xl mb-14 ${alignment[align] || alignment.center} ${className}`}> 
            {eyebrow && (
                <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-[#4371AC]">
                    {eyebrow}
                </span>
            )}

            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                {title}
            </h2>

            {description && (
                <p className="mt-5 text-base leading-7 text-[#AAB7C9] sm:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
}