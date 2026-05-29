import { motion } from "framer-motion";
import pranavImage from "../assets/images/pranav.png";

const Hero = () => {

return (

    <section
        id="hero"
        className="min-h-screen flex items-center px-6 pt-32 relative overflow-hidden"
    >

        {/* NOISE */}

        <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
                backgroundImage:
                    "url('https://grainy-gradients.vercel.app/noise.svg')",
            }}
        />

        {/* SOFT LIGHT */}

        <div className="absolute top-[-15rem] left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] bg-white/[0.03] blur-[180px] rounded-full" />

        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-20 items-center">

            {/* LEFT */}

            <div className="relative z-10">

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-white/40 tracking-[0.35em] uppercase text-xs md:text-sm mb-8"
                >
                    Creative Full Stack Developer
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="leading-[0.85]"
                >

                    <span
                        className="block text-[4rem] sm:text-[6rem] md:text-[9rem] font-black tracking-[0.05em]"
                        style={{
                            fontFamily: "Eyekons",
                        }}
                    >
                        PRANAV
                    </span>

                    <span
                        className="block text-[4rem] sm:text-[6rem] md:text-[9rem] text-white/15 font-black tracking-[0.05em]"
                        style={{
                            fontFamily: "Eyekons",
                        }}
                    >
                        BIRLA
                    </span>

                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-10 max-w-xl text-white/45 text-lg md:text-2xl leading-relaxed"
                >
                    Building premium digital experiences that combine
                    creativity, storytelling and engineering.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-12 flex flex-wrap gap-4"
                >

                    <a
                        href="#projects"
                        className="px-7 py-4 rounded-full bg-white text-black font-medium hover:scale-[1.03] transition-all"
                    >
                        View Work
                    </a>

                    <a
                        href="#contact"
                        className="px-7 py-4 rounded-full border border-white/10 hover:border-white/25 transition-all"
                    >
                        Contact Me
                    </a>

                </motion.div>

            </div>

            {/* RIGHT */}

            <div className="relative flex justify-center md:justify-end">

                {/* FLOATING SKILLS */}

                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                    }}
                    className="absolute top-[10%] left-0 px-5 py-3 rounded-full border border-white/10 bg-black/50 backdrop-blur-xl"
                >
                    React
                </motion.div>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                    }}
                    className="absolute bottom-[15%] right-0 px-5 py-3 rounded-full border border-white/10 bg-black/50 backdrop-blur-xl"
                >
                    ThreeJS
                </motion.div>

                <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                    }}
                    className="absolute top-[45%] left-[-2rem] px-5 py-3 rounded-full border border-white/10 bg-black/50 backdrop-blur-xl"
                >
                    GSAP
                </motion.div>

                <motion.div
                    animate={{ y: [0, 12, 0] }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                    }}
                    className="absolute top-[25%] right-[-1rem] px-5 py-3 rounded-full border border-white/10 bg-black/50 backdrop-blur-xl"
                >
                    NodeJS
                </motion.div>

                {/* IMAGE */}

                <div className="relative">

                    <div className="absolute inset-0 bg-white/[0.04] blur-[120px] rounded-full" />

                    <img
                        src={pranavImage}
                        alt="Pranav Birla"
                        className="relative w-[22rem] sm:w-[28rem] md:w-[36rem] object-contain"
                    />

                </div>

            </div>

        </div>

    </section>

);

};

export default Hero;