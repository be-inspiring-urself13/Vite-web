import Article from "./components/Article";
import Aside from "./components/Aside";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import TableSection from "./components/TableSection";
import Footer from "./components/Footer";

function App() {
    return (
        <>
            <Navbar />
            <Header />
            <Hero />
            <div className="flex flex-col md:flex-row mx-auto p-6">
                <main className="flex-1">
                    <Article />
                    <TableSection />
                </main>
                <Aside />
            </div>
            <Footer />
        </>
    )
}

export default App