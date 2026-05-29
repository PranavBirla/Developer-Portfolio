import { motion } from "framer-motion";

const steps = [

{
    number: "01",
    title: "Discover",
    description:
        "Understanding the problem, audience and goals before making technical decisions.",
},

{
    number: "02",
    title: "Design",
    description:
        "Creating intuitive experiences that balance usability, storytelling and visual clarity.",
},

{
    number: "03",
    title: "Build",
    description:
        "Developing scalable full-stack solutions using modern technologies and clean architecture.",
},

{
    number: "04",
    title: "Launch",
    description:
        "Deploying, optimizing and continuously improving products based on real-world feedback.",
},

];

const Process = () => {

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
                Process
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
                FROM IDEA
                <br />
                TO PRODUCT
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-6">

                {steps.map((step, index) => (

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
                            rounded-[2rem]
                            bg-[#0B0B0B]
                            p-10
                        "
                    >

                        <p
                            className="
                                text-white/20
                                text-5xl
                                font-black
                                mb-8
                            "
                        >
                            {step.number}
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-semibold
                                mb-4
                            "
                        >
                            {step.title}
                        </h3>

                        <p
                            className="
                                text-white/45
                                leading-relaxed
                            "
                        >
                            {step.description}
                        </p>

                    </motion.div>

                ))}

            </div>

        </div>

    </section>

);

};

export default Process;