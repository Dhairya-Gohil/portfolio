import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    const navItems = [
        { name: "Home", id: "home" },
        { name: "About", id: "about" },
        { name: "Skills", id: "skills" },
        { name: "Projects", id: "projects" },
        { name: "Experience", id: "experience" },
        { name: "Education", id: "education" },
        { name: "Beyond Code", id: "beyond-code" },
        { name: "Contact", id: "contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            // If near bottom of the page, activate the last section
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
                setActiveSection(navItems[navItems.length - 1].id);
                return;
            }

            const sections = navItems
                .map((item) => document.getElementById(item.id))
                .filter(Boolean);

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                const rect = section.getBoundingClientRect();

                // If the top of the section is above 40% of viewport height
                if (rect.top <= window.innerHeight * 0.4) {
                    setActiveSection(section.id);

                    // Silently update the URL hash so refresh brings user back here
                    const currentHash = window.location.hash;
                    if (currentHash !== `#${section.id}` && section.id !== "home") {
                        window.history.replaceState(null, '', `#${section.id}`);
                    } else if (currentHash && section.id === "home") {
                        window.history.replaceState(null, '', '/');
                    }

                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        // Call it immediately over a few ticks to assert position on refresh
        handleScroll();
        setTimeout(handleScroll, 100);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (id) => {
        setMenuOpen(false);

        const section = document.getElementById(id);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <nav className="navbar">
            <div className="nav-container">

                <a
                    href="#home"
                    className="logo"
                    onClick={() => handleNavClick("home")}
                >
                    Dhairya<span>.</span>
                </a>

                <div className={`nav-links ${menuOpen ? "active" : ""}`}>
                    {navItems.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={activeSection === item.id ? "active" : ""}
                            onClick={() => handleNavClick(item.id)}
                        >
                            {item.name}
                        </a>
                    ))}
                </div>

                <button
                    className="menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

            </div>
        </nav>
    );
}

export default Navbar;