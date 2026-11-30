import Image from 'next/image';

export default function ProjectCard({
    title,
    description,
    image,
    website,
}) {
    return (
        <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0E2042] transition-all duration-300 hover:-translate-y-2 hover:border-[#4371AC]/50">

            <div
                className="w-full overflow-hidden bg-[#0B1F3A]"
                style={{
                    aspectRatio: '16 / 10',
                    position: 'relative',
                }}
            >
                {image ? (
                    <Image
                        src={image}
                        alt={`${title} website preview`}
                        fill
                        quality={90}
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <span className="text-4xl font-bold text-[#4371AC]">
                            {title.charAt(0)}
                        </span>
                    </div>
                )}
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-white">
                    {title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#AAB7C9]">
                    {description}
                </p>

                {website && (
                    <a
                        href={website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#4371AC] transition-colors hover:text-white"
                    >
                        View Website
                        <span>&rarr;</span>
                    </a>
                )}
            </div>
        </article>
    );
}