const Footer = () => {

    return (
    
        <footer
            className="
                border-t
                border-white/10
                py-10
                px-6
            "
        >
    
            <div
                className="
                    max-w-7xl
                    mx-auto
                    flex
                    flex-col
                    md:flex-row
                    justify-between
                    items-center
                    gap-5
                "
            >
    
                <p
                    className="
                        text-white/25
                        text-xs
                        md:text-sm
                        tracking-[0.2em]
                        uppercase
                    "
                >
                    Built With Creativity, Curiosity &
                    Countless Hours Of Building.
                </p>
    
                <p
                    className="
                        text-white/20
                        text-xs
                        md:text-sm
                    "
                >
                    © {new Date().getFullYear()} Pranav Birla
                </p>
    
            </div>
    
        </footer>
    
    );
    
    };
    
    export default Footer;