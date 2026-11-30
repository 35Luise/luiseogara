import PageLayout from '../../components/layout/PageLayout';

export default function ProjectNotFound() {
    return (
        <PageLayout>
            <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
                <h1 className="text-4xl font-bold text-white">
                    Project Not Found
                </h1>

                <p className="mt-4 text-[#AAB7C9]">
                    Sorry, the project you are looking for does not exist.
                </p>

                <a
                    href="/#projects"
                    className="mt-8 rounded-lg bg-[#295287] px-6 py-3 text-white transition hover:bg-[#4371AC]"
                >
                    Back to Projects
                </a>
            </main>
        </PageLayout>
    );
}