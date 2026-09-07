import { ArrowUp } from "lucide-react";

function Footer() {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (<footer className="footer"> <div className="container"> <div className="footer-top"> <div className="footer-brand"> <a href="#home" className="footer-logo">
        DG<span>.</span> </a>
        <p>
            Computer Science & Engineering Student
        </p>
    </div>

        <div className="footer-links">
            <h3>Quick Links</h3>

            <div>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </div>
        </div>

        <div className="footer-social">
            <h3>Connect</h3>

            <div>
                <a
                    href="https://github.com/Dhairya-Gohil"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17 0-1.56-.5-2.8-1.5-3.8.16-.38.65-1.79-.15-3.75 0 0-1.2-.38-3.9 1.45a13.3 13.3 0 0 0-7 0c-2.7-1.83-3.9-1.45-3.9-1.45-.8 1.96-.31 3.37-.15 3.75-1 1-1.5 2.24-1.5 3.8 0 5.77 3.35 6.79 6.5 7.17A4.8 4.8 0 0 0 8 18v4" /><path d="M4 20c-1.5 0-2.5-1-2.5-1" /></svg>
                </a>

                <a
                    href="https://www.linkedin.com/in/dhairya-gohil/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
            </div>
        </div>

        <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
        >
            <ArrowUp size={19} />
        </button>
    </div>

        <div className="footer-bottom">
            <p>
                © {new Date().getFullYear()} Dhairya Gohil. All rights reserved.
            </p>

            <p>
                Built with React & JavaScript
            </p>
        </div>
    </div>
    </footer>

    );
}

export default Footer;
