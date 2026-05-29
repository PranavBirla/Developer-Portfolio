import { motion } from "framer-motion";

const Story = () => {

return (


    <section
        id="story"
        className="py-32 md:py-44 px-6 border-t border-white/10"
    >

        <div className="max-w-7xl mx-auto">

            <div className="grid md:grid-cols-2 gap-20">

                {/* LEFT */}

                <div>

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
                            tracking-[0.3em]
                            uppercase
                            text-xs
                            md:text-sm
                            mb-8
                        "
                    >
                        My Story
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
                        transition={{
                            duration: 0.8,
                        }}
                        className="
                            text-[3rem]
                            sm:text-[5rem]
                            md:text-[7rem]
                            leading-[0.9]
                            font-black
                            tracking-[-0.05em]
                        "
                    >

                        I DON'T
                        <br />

                        JUST BUILD
                        <br />

                        WEBSITES.

                    </motion.h2>

                </div>

                {/* RIGHT */}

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

                        My journey started with music production.

                        Through creating music, I learned storytelling,
                        emotion, attention to detail and how small
                        decisions shape the entire experience.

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

                        Today I bring the same mindset into software
                        development.

                        I focus on building products that are not only
                        functional but memorable, intuitive and visually
                        engaging.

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
                            text-white/35
                            text-lg
                            md:text-xl
                            leading-relaxed
                        "
                    >

                        Whether it's an EV charging platform,
                        a farmer marketplace, a social platform or a
                        creative portfolio, my goal remains the same:

                    </motion.p>

                    <motion.h3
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
                            delay: 0.4,
                        }}
                        className="
                            mt-8
                            text-2xl
                            md:text-4xl
                            font-semibold
                            leading-tight
                        "
                    >

                        Build experiences
                        people genuinely
                        enjoy using.

                    </motion.h3>

                </div>

            </div>

        </div>

    </section>

);

};

export default Story;