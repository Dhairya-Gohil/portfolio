import { Code2, Brain, Rocket, BrainCircuit } from "lucide-react";

function About() {
    const highlights = [
        {
            icon: <Code2 size={24} />,
            title: "Software Development",
            description:
                "Building practical applications with clean, structured, and efficient code.",
        },
        {
            icon: <Brain size={24} />,
            title: "Problem Solving",
            description:
                "Applying logical thinking and technical knowledge to solve real-world problems.",
        },

        {
            icon: <BrainCircuit size={24} />,
            title: "Machine Learning & AI",
            description:
                "Exploring AI and machine learning to analyze data and solve real-world problems.",
        },
        {
            icon: <Rocket size={24} />,
            title: "Continuous Learning",
            description:
                "Exploring new technologies and continuously improving my technical skills.",
        },
    ];

    return (<section id="about" className="about section"> <div className="container"> <div className="section-heading"> <span className="section-tag">ABOUT ME</span>

        <h2 className="section-title">
            A little about my journey.
        </h2>
    </div>

        <div className="about-content">
            <div className="about-text">
                <p>
                    I'm a Computer Science and Engineering graduate passionate about technology, problem-solving,
                    and building meaningful solutions. I enjoy exploring how software, data,
                    and intelligent systems can transform ideas into practical applications and valuable insights.
                </p>

                <p>
                    Throughout my academic journey and personal projects, I've worked with various programming
                    languages, databases, development tools, and technologies. These experiences have helped me
                    develop a strong foundation in analytical thinking, logical problem-solving, and building
                    practical solutions.
                </p>

                <p>
                    I'm interested in exploring different areas of technology and continuously expanding
                    my knowledge through hands-on projects and new challenges. I believe that learning,
                    experimentation, and adaptability are essential for growing in an ever-evolving
                    technological landscape.
                </p>

                <div className="about-quick-info">
                    <div>
                        <span>Education</span>
                        <strong>B.Tech in Computer Science & Engineering</strong>
                    </div>

                    <div>
                        <span>Focus Areas</span>
                        <strong>Software Development · AI/ML · Data & Analytics</strong>
                    </div>
                </div>
            </div>

            <div className="about-highlights">
                {highlights.map((item) => (
                    <div className="highlight-card" key={item.title}>
                        <div className="highlight-icon">
                            {item.icon}
                        </div>

                        <div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
    </section>

    );
}

export default About;
