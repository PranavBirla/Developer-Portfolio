import { motion } from "framer-motion";

const projects = [
{
title: "PlugBook",
category: "EV Charging Reservation Platform",
image: "/plugbook.png",
problem:
"EV users often face uncertainty when arriving at charging stations due to unavailable charging slots and long waiting times.",
solution:
"Built a smart reservation platform that allows users to discover, reserve and manage charging slots before arriving.",
tech:
"React • NodeJS • MongoDB • Authentication • REST APIs",
},

{
    title: "Krishiq",
    category: "Farmer Marketplace",
    image: "/krishiq.png",
    problem:
        "Farmers frequently lose profit because of unnecessary intermediaries between buyers and producers.",
    solution:
        "Created a platform that connects farmers directly with buyers, improving transparency and market access.",
    tech:
        "React • Express • MongoDB • Marketplace Architecture",
},

{
    title: "MicroSocial",
    category: "Private Social Platform",
    image: "/microsocial.png",
    problem:
        "Traditional social media platforms often feel cluttered and impersonal for close communities.",
    solution:
        "Built a lightweight social platform designed for friends and family with a focus on simplicity and privacy.",
    tech:
        "React • NodeJS • MongoDB • Authentication",
},

{
    title: "Music Portfolio",
    category: "Creative Portfolio Experience",
    image: "/musicportfolio.png",
    problem:
        "Creative professionals need portfolios that communicate identity rather than simply displaying work.",
    solution:
        "Designed and developed a cinematic portfolio experience featuring storytelling, motion and immersive visuals.",
    tech:
        "React • Framer Motion • Creative UI Design",
},

];

const Projects = () => {

return (

    <section
        id="projects"
        className="py-32 md:py-44 px-6 border-t border-white/10"
    >

        <div className="max-w-7xl mx-auto">

            <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="
                    text-white/40
                    uppercase
                    tracking-[0.3em]
                    text-sm
                    mb-10
                "
            >
                Selected Work
            </motion.p>

            <motion.h2
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
                PRODUCTS
                <br />
                I'VE BUILT
            </motion.h2>

            <div className="flex flex-col gap-32">

                {projects.map((project, index) => (

                    <div
                        key={index}
                        className="
                            grid
                            lg:grid-cols-2
                            gap-14
                            items-center
                        "
                    >

                        <motion.div
                            initial={{
                                opacity: 0,
                                x: -50,
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0,
                            }}
                            viewport={{
                                once: true,
                            }}
                            className="
                                relative
                                border
                                border-white/10
                                rounded-[2rem]
                                overflow-hidden
                                bg-[#0B0B0B]
                            "
                        >

                            <img
                                src={project.image}
                                alt={project.title}
                                className="
                                    w-full
                                    object-cover
                                "
                            />

                        </motion.div>

                        <motion.div
                            initial={{
                                opacity: 0,
                                x: 50,
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0,
                            }}
                            viewport={{
                                once: true,
                            }}
                        >

                            <p
                                className="
                                    text-white/35
                                    uppercase
                                    tracking-[0.25em]
                                    text-sm
                                    mb-4
                                "
                            >
                                {project.category}
                            </p>

                            <h3
                                className="
                                    text-5xl
                                    md:text-7xl
                                    font-black
                                    tracking-[-0.05em]
                                    mb-8
                                "
                            >
                                {project.title}
                            </h3>

                            <div className="space-y-8">

                                <div>

                                    <h4 className="mb-2 text-white">
                                        Problem
                                    </h4>

                                    <p className="text-white/45 leading-relaxed">
                                        {project.problem}
                                    </p>

                                </div>

                                <div>

                                    <h4 className="mb-2 text-white">
                                        Solution
                                    </h4>

                                    <p className="text-white/45 leading-relaxed">
                                        {project.solution}
                                    </p>

                                </div>

                                <div>

                                    <h4 className="mb-2 text-white">
                                        Stack
                                    </h4>

                                    <p className="text-white/45 leading-relaxed">
                                        {project.tech}
                                    </p>

                                </div>

                            </div>

                        </motion.div>

                    </div>

                ))}

            </div>

        </div>

    </section>

);

};

export default Projects;