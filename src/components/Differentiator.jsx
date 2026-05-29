import { motion } from "framer-motion";

const Differentiator = () => {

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
                What Makes Me Different
            </motion.p>

            <div className="grid lg:grid-cols-2 gap-20">

                <div>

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
                        "
                    >

                        CREATIVE
                        <br />

                        MIND.
                        <br />

                        ENGINEERING
                        <br />

                        APPROACH.

                    </motion.h2>

                </div>

                <div className="flex flex-col justify-center">

                    <motion.p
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
                            delay: 0.1,
                        }}
                        className="
                            text-white/65
                            text-lg
                            md:text-xl
                            leading-relaxed
                            mb-8
                        "
                    >

                        Most developers focus only on functionality.

                        They build systems that work.

                    </motion.p>

                    <motion.p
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
                            delay: 0.2,
                        }}
                        className="
                            text-white/45
                            text-lg
                            md:text-xl
                            leading-relaxed
                            mb-8
                        "
                    >

                        My background in music production taught me
                        storytelling, rhythm, emotion and attention
                        to detail.

                        Those same principles influence every
                        interface, animation and product I create.

                    </motion.p>

                    <motion.p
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
                            delay: 0.3,
                        }}
                        className="
                            text-white/45
                            text-lg
                            md:text-xl
                            leading-relaxed
                        "
                    >

                        I combine creativity, user experience and
                        full stack engineering to build products that
                        are useful, memorable and enjoyable to use.

                    </motion.p>

                </div>

            </div>

        </div>

    </section>

);

};

export default Differentiator;