import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {

const [menuOpen, setMenuOpen] = useState(false);

return (

    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] md:w-auto">

        <div className="px-5 md:px-8 py-4 rounded-full border border-white/10 bg-black/70 backdrop-blur-xl flex items-center justify-between gap-10">

            {/* LOGO */}

            <a
                href="#hero"
                className="text-xs md:text-sm tracking-[0.35em] font-semibold uppercase whitespace-nowrap"
            >
                PRANAV
            </a>

            {/* DESKTOP NAV */}

            <div className="hidden md:flex items-center gap-8 text-sm text-white/45">

                <a
                    href="#story"
                    className="hover:text-white transition-all duration-300"
                >
                    Story
                </a>

                <a
                    href="#projects"
                    className="hover:text-white transition-all duration-300"
                >
                    Work
                </a>

                <a
                    href="#services"
                    className="hover:text-white transition-all duration-300"
                >
                    Services
                </a>

                <a
                    href="#contact"
                    className="hover:text-white transition-all duration-300"
                >
                    Contact
                </a>

            </div>

            {/* MOBILE BUTTON */}

            <button
                className="md:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

        </div>

        {/* MOBILE MENU */}

        <div
            className={`
                md:hidden
                overflow-hidden
                transition-all
                duration-300
                ${menuOpen
                    ? "max-h-[400px] opacity-100 mt-3"
                    : "max-h-0 opacity-0"
                }
            `}
        >

            <div className="rounded-[2rem] border border-white/10 bg-black/90 backdrop-blur-xl p-4 flex flex-col">

                <a
                    href="#story"
                    className="py-4 border-b border-white/5 text-white/60 hover:text-white"
                >
                    Story
                </a>

                <a
                    href="#projects"
                    className="py-4 border-b border-white/5 text-white/60 hover:text-white"
                >
                    Work
                </a>

                <a
                    href="#services"
                    className="py-4 border-b border-white/5 text-white/60 hover:text-white"
                >
                    Services
                </a>

                <a
                    href="#contact"
                    className="py-4 text-white/60 hover:text-white"
                >
                    Contact
                </a>

            </div>

        </div>

    </nav>

);

};

export default Navbar;