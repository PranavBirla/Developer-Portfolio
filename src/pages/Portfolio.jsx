import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import Story from "../components/Story";
import Projects from "../components/Projects";
import Process from "../components/Process";
import TechStack from "../components/TechStack";
import Differentiator from "../components/Differentiator";
import CurrentlyBuilding from "../components/CurrentlyBuilding";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Portfolio = () => {

return (

    <div
        className="
            bg-[#050505]
            text-white
            min-h-screen
            overflow-hidden
            relative
        "
    >

        {/* NOISE */}

        <div
            className="
                fixed
                inset-0
                opacity-[0.03]
                pointer-events-none
                z-[1]
            "
            style={{
                backgroundImage:
                    "url('https://grainy-gradients.vercel.app/noise.svg')",
            }}
        />

        {/* GLOBAL LIGHT */}

        <div
            className="
                fixed
                top-[-20rem]
                left-1/2
                -translate-x-1/2
                w-[40rem]
                h-[40rem]
                bg-white/[0.03]
                blur-[180px]
                rounded-full
                pointer-events-none
            "
        />

        <Navbar />

        <main className="relative z-10">

            <Hero />

            <TrustStrip />

            <Story />

            <Projects />

            <Process />

            <TechStack />

            <Differentiator />

            <CurrentlyBuilding />

            <Services />

            <Contact />

        </main>

        <Footer />

    </div>

);

};

export default Portfolio;