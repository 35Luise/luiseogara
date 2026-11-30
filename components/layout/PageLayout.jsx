import Navbar from './Navbar';
import Footer from './Footer';

export default function PageLayout({ children }) {
    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20">
                {children}
            </main>
            <Footer />
        </>
    )
}