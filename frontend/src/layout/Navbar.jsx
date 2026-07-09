import { GiHamburgerMenu } from "react-icons/gi";
import { useEffect, useState } from "react";

const navLinks = [
    { href: "#about", label: "About" },
    { href: "#features", label: "Features" },
    { href: "#demo", label: "Demo" },
    { href: "#team", label: "Team" },
];

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl">
            <nav className={`flex items-center justify-between rounded-full px-8 transition-all duration-300 ${
            isScrolled ? "py-3 glass-strong shadow-lg" : "py-4 glass border-transparent"
            }`}>
                
                {/* Project Name / Logo */}
                <a href='#home' className="text-lg font-bold tracking-tight text-text-title hover:text-accent transition-colors">
                    ProjectName
                </a>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, index) => (
                    <a 
                        key={index} 
                        href={link.href} 
                        className="hover:text-accent transition-colors font-medium text-medium">
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button 
                    className="md:hidden p-2 text-text-body hover:text-accent cursor-pointer transition-colors text-2xl" 
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    aria-label="Toggle Menu"
                >
                    <GiHamburgerMenu />
                </button>

                {/* Mobile DropDown Menu */}
                {isMobileMenuOpen && (
                    <div className="absolute top-20 left-0 right-0 md:hidden glass-strong rounded-2xl p-6 flex flex-col gap-6 shadow-sm border border-border animate-fade-in">
                        {navLinks.map((link, index) => (
                            <a 
                            href={link.href} 
                            key={index} 
                            onClick={() => setIsMobileMenuOpen(false)} 
                            className="text-lg text-text-body hover:text-accent transition-colors font-medium py-2">
                                {link.label}
                            </a>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    );
};