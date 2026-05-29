import { motion } from "framer-motion";
import { FaEnvelope } from "react-icons/fa";

const Contact = () => {

return (

    <section
        id="contact"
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
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="
                    text-white/40
                    uppercase
                    tracking-[0.3em]
                    text-sm
                    mb-8
                "
            >
                Contact
            </motion.p>

            <motion.h2
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="
                    text-[3rem]
                    sm:text-[5rem]
                    md:text-[8rem]
                    font-black
                    leading-[0.9]
                    tracking-[-0.05em]
                "
            >
                LET'S BUILD
                <br />
                SOMETHING
                <br />
                REMARKABLE
            </motion.h2>

            <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="
                    mt-10
                    max-w-2xl
                    text-white/45
                    text-lg
                    md:text-xl
                    leading-relaxed
                "
            >
                Available for freelance projects,
                creative collaborations and product
                development opportunities.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-14"
            >

                <a
                    href="mailto:pranavworksofficial@gmail.com"
                    className="
                        inline-flex
                        items-center
                        gap-4
                        px-8
                        py-5
                        rounded-full
                        bg-white
                        text-black
                        font-medium
                        hover:scale-[1.02]
                        transition-all
                    "
                >

                    <FaEnvelope />

                    Email Me

                </a>

            </motion.div>

        </div>

    </section>

);

};

export default Contact;