import Head from 'next/head';
import Link from 'next/link';
import Container from '../components/ui/Container';
import PageLayout from '../components/layout/PageLayout';

export default function Custom404() {
    return (
        <>
            <Head>
                <title>
                    Page Not Found | Luise Ogara
                </title>
                <meta
                    name="description"
                    content="The page you're looking for could not be found."
                />
            </Head>

            <PageLayout>
                <section className="flex min-h-[70vh] items-center justify-center bg-[#0B1F3A] py-20">
                    <Container>
                        <div className="mx-auto max-w-xl text-center">
                            <h1 className="text-8xl font-bold text-[#4371AC]">
                                404
                            </h1>

                            <h2 className="mt-6 text-3xl font-bold text-white">
                                Page Not Found
                            </h2>

                            <p className="mt-4 leading-7 text-[#AAB7C9]">
                                Sorry, the page you're looking for doesn't exist or may have been moved.
                            </p>

                            <Link
                                href="/"
                                className="mt-8 inline-block rounded-lg bg-[#295287] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4371AC]"
                            >
                                Return to Homepage
                            </Link>
                        </div>
                    </Container>
                </section>
            </PageLayout>
        </>
    );
}