import {
    ArrowDown,
    Download,
    Mail,
} from "lucide-react";

function Hero() {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">

                <div className="hero-content">

                    <p className="hero-greeting">
                        HELLO, I'M
                    </p>

                    <h1>
                        Dhairya <span>Gohil.</span>
                    </h1>

                    <h2>
                        Computer Science Engineer
                    </h2>

                    <p className="hero-description">
                        I enjoy building practical solutions, solving complex problems, and exploring technology to
                        turn ideas into meaningful applications and insights.
                        Driven by curiosity and continuous learning, I’m always looking to create, analyze, and innovate.
                    </p>

                    <div className="hero-buttons">

                        <a href="#projects" className="primary-btn" onClick={(e) => {
                            e.preventDefault();
                            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}>
                            View My Work
                            <ArrowDown size={17} />
                        </a>

                        <a
                            href="/Dhairya_Gohil_Resume.pdf"
                            className="secondary-btn"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Download Resume
                            <Download size={17} />
                        </a>

                    </div>

                    <div className="hero-socials">

                        <a
                            href="https://github.com/Dhairya-Gohil"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17 0-1.56-.5-2.8-1.5-3.8.16-.38.65-1.79-.15-3.75 0 0-1.2-.38-3.9 1.45a13.3 13.3 0 0 0-7 0c-2.7-1.83-3.9-1.45-3.9-1.45-.8 1.96-.31 3.37-.15 3.75-1 1-1.5 2.24-1.5 3.8 0 5.77 3.35 6.79 6.5 7.17A4.8 4.8 0 0 0 8 18v4" /><path d="M4 20c-1.5 0-2.5-1-2.5-1" /></svg>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/dhairya-gohil/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                        </a>

                        <a
                            href="mailto:gohildhairya1004@gmail.com"
                            aria-label="Email"
                        >
                            <Mail size={19} />
                        </a>

                    </div>

                </div>

                <div className="hero-visual">

                    <div className="code-window">

                        <div className="code-header">

                            <div className="code-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                            <span className="code-file">
                                dhairya.py
                            </span>

                        </div>

                        <div className="code-content">

                            <div>
                                <span className="code-blue">class</span>{" "}
                                <span className="code-variable">Developer</span>:
                            </div>

                            <div className="code-indent">

                                <div>
                                    name = <span className="code-string">"Dhairya Gohil"</span>
                                </div>

                                <div>
                                    role = <span className="code-string">"Developer"</span>
                                </div>

                                <div>
                                    passion = [<span className="code-string">"Coding"</span>, <span className="code-string">"Technology"</span>]
                                </div>

                                <div>
                                    status = <span className="code-string">"Learning"</span>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default Hero;