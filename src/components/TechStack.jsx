import { motion } from "framer-motion";

const technologies = [
"React",
"GSAP",
"ThreeJS",
"React Three Fiber",
"NodeJS",
"ExpressJS",
"MongoDB",
"REST APIs",
"Authentication",
"Git",
"Deployment",
"Responsive Design",
];

const TechStack = () => {

return (

    <section
        className="
            py-32
            md:py-44
            border-t
            border-white/10
            overflow-hidden
        "
    >

        <div className="max-w-7xl mx-auto px-6">

            <motion.p
                initial={{
                    opacity: 0,
                    y: 30,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                }}
                className="
                    text-white/40
                    uppercase
                    tracking-[0.3em]
                    text-sm
                    mb-8
                "
            >
                Toolkit
            </motion.p>

            <motion.h2
                initial={{
                    opacity: 0,
                    y: 50,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                }}
                className="
                    text-[3rem]
                    sm:text-[5rem]
                    md:text-[7rem]
                    font-black
                    leading-[0.9]
                    tracking-[-0.05em]
                    mb-24
                "
            >
                TOOLS
                <br />
                I TRUST
            </motion.h2>

        </div>

        {/* MARQUEE */}

        <div className="overflow-hidden">

            <div className="flex whitespace-nowrap animate-marquee">

                {[...Array(2)].map((_, index) => (

                    <div
                        key={index}
                        className="
                            flex
                            items-center
                            gap-12
                            mr-12
                        "
                    >

                        {technologies.map((tech, i) => (

                            <div
                                key={i}
                                className="
                                    text-2xl
                                    md:text-5xl
                                    font-black
                                    text-white/15
                                    tracking-[0.08em]
                                "
                            >
                                {tech}
                            </div>

                        ))}

                    </div>

                ))}

            </div>

        </div>

    </section>

);

};

export default TechStack;