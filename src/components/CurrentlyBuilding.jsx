import { motion } from "framer-motion";

const items = [

{
    title: "PlugBook",
    subtitle: "EV Infrastructure Product",
    description:
        "Continuously improving the charging reservation experience and exploring scalable product architecture.",
},

{
    title: "Creative Development",
    subtitle: "GSAP • ThreeJS • R3F",
    description:
        "Experimenting with immersive web experiences, motion systems and advanced frontend interactions.",
},

{
    title: "Freelance Collaborations",
    subtitle: "Open For New Projects",
    description:
        "Working with founders, creators and businesses looking to build premium digital experiences.",
},

];

const CurrentlyBuilding = () => {

return (

    <section
        className="
            py-32
            md:py-44
            px-6
            border-t
            border-white/10
        "
    >

        <div className="max-w-7xl mx-auto">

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
                Currently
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
                CURRENTLY
                <br />
                BUILDING
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-6">

                {items.map((item, index) => (

                    <motion.div
                        key={index}
                        initial={{
                            opacity: 0,
                            y: 40,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        viewport={{
                            once: true,
                        }}
                        transition={{
                            delay: index * 0.1,
                        }}
                        className="
                            border
                            border-white/10
                            bg-[#0B0B0B]
                            rounded-[2rem]
                            p-8
                        "
                    >

                        <h3
                            className="
                                text-2xl
                                md:text-3xl
                                font-semibold
                                mb-3
                            "
                        >
                            {item.title}
                        </h3>

                        <p
                            className="
                                text-white/35
                                uppercase
                                tracking-[0.2em]
                                text-xs
                                mb-6
                            "
                        >
                            {item.subtitle}
                        </p>

                        <p
                            className="
                                text-white/45
                                leading-relaxed
                            "
                        >
                            {item.description}
                        </p>

                    </motion.div>

                ))}

            </div>

        </div>

    </section>

);

};

export default CurrentlyBuilding;