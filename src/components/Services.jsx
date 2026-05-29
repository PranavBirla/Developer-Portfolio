import { motion } from "framer-motion";

const services = [

{
    title: "Portfolio Websites",
    description:
        "Premium personal websites designed to showcase work, build credibility and attract opportunities.",
},

{
    title: "Business Websites",
    description:
        "Modern websites focused on helping businesses establish trust and generate leads online.",
},

{
    title: "Interactive Experiences",
    description:
        "Creative web experiences using advanced animations, storytelling and immersive interfaces.",
},

{
    title: "Full Stack Applications",
    description:
        "Custom web applications built with scalable architecture, authentication and database systems.",
},

];

const Services = () => {

return (

    <section
        id="services"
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
                Services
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
                WHAT
                <br />
                I BUILD
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-6">

                {services.map((service, index) => (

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
                            p-10
                        "
                    >

                        <h3
                            className="
                                text-3xl
                                md:text-4xl
                                font-semibold
                                mb-6
                            "
                        >
                            {service.title}
                        </h3>

                        <p
                            className="
                                text-white/45
                                leading-relaxed
                                text-lg
                            "
                        >
                            {service.description}
                        </p>

                    </motion.div>

                ))}

            </div>

        </div>

    </section>

);

};

export default Services;