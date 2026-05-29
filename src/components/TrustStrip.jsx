import { motion } from "framer-motion";

const stats = [
{
number: "4+",
title: "Production Projects",
},
{
number: "Full Stack",
title: "Development",
},
{
number: "Creative",
title: "Engineering",
},
{
number: "Open",
title: "For Freelance Work",
},
];

const TrustStrip = () => {

return (

    <section className="px-6 py-20 border-t border-white/10">

        <div className="max-w-7xl mx-auto">

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                {stats.map((item, index) => (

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
                            duration: 0.6,
                            delay: index * 0.1,
                        }}
                        className="
                            border
                            border-white/10
                            rounded-[2rem]
                            p-8
                            bg-[#0B0B0B]
                        "
                    >

                        <h3 className="text-2xl md:text-4xl font-semibold mb-3">

                            {item.number}

                        </h3>

                        <p className="text-white/40 text-sm md:text-base">

                            {item.title}

                        </p>

                    </motion.div>

                ))}

            </div>

        </div>

    </section>

);

};

export default TrustStrip;