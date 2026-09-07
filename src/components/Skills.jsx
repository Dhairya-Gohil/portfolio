import {
    Code2,
    BrainCircuit,
    ServerCog,
    PanelsTopLeft,
    BarChart3,
} from "lucide-react";

function Skills() {
    const skillCategories = [
        {
            title: "Languages",
            icon: <Code2 size={26} />,
            skills: [
                "Python",
                "SQL",
                "JavaScript",
            ],
        },
        {
            title: "AI / ML",
            icon: <BrainCircuit size={26} />,
            skills: [
                "Machine Learning",
                "Deep Learning",
                "Natural Language Processing",
                "Retrieval-Augmented Generation",
                "Scikit-learn",
                "PyTorch",
            ],
        },
        {
            title: "Backend & Database",
            icon: <ServerCog size={26} />,
            skills: [
                "JavaScript",
                "Node.js",
                "Express.js",
                "Next.js",
                "REST APIs",
                "MySQL",
                "PostgreSQL",
                "Firebase",
            ],
        },
        {
            title: "Frontend & Tools",
            icon: <PanelsTopLeft size={26} />,
            skills: [
                "JavaScript",
                "React.js",
                "HTML/CSS",
                "Front-End Development",
                "Postman",
                "Git",
                "GitHub",
            ],
        },
        {
            title: "Data Analysis & Visualization",
            icon: <BarChart3 size={26} />,
            skills: [
                "Pandas",
                "NumPy",
                "Matplotlib",
                "Excel",
                "Power BI",
                "Seaborn",
                "Tableau",
            ],
        },
    ];

    return (
        <section id="skills" className="skills section">
            <div className="container">
                <div className="section-heading">
                    <span className="section-tag">SKILLS</span>

                    <h2 className="section-title">
                        Technologies I work with.
                    </h2>

                    <p className="section-description">
                        A collection of programming languages, frameworks,
                        databases, AI/ML technologies, and tools I've used
                        through academic work, internships, and personal
                        projects.
                    </p>
                </div>

                <div className="skills-grid">
                    {skillCategories.map((category) => (
                        <div className="skill-card" key={category.title}>
                            <div className="skill-card-header">
                                <div className="skill-icon">
                                    {category.icon}
                                </div>

                                <h3>{category.title}</h3>
                            </div>

                            <div className="skill-tags">
                                {category.skills.map((skill) => (
                                    <span key={skill}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;