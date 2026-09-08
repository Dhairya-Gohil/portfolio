import {
    ArrowLeft,
    CheckCircle2,
    CircleAlert,
    ExternalLink,
    Layers,
    Lightbulb,
    Workflow,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";
import projects from "../data/projects";

function ProjectDetails() {
    const { projectId } = useParams();

    const project = projects.find(
        (project) => project.id === projectId
    );

    if (!project) {
        return (
            <main className="project-not-found">
                <span className="section-tag">404</span>

                <h1>Project not found</h1>

                <p>
                    The project you're looking for doesn't exist or may have
                    been moved.
                </p>

                <Link to="/" className="primary-btn">
                    <ArrowLeft size={18} />
                    Back to Portfolio
                </Link>
            </main>
        );
    }

    return (
        <main className="project-details-page">
            <div className="container">

                {/* Back */}
                <Link
                    to="/"
                    state={{ scrollToProjects: true }}
                    className="back-link"
                >
                    <ArrowLeft size={18} />
                    Back to Projects
                </Link>

                {/* Hero */}
                <header className="project-details-hero">

                    <div className="project-details-label">
                        <Layers size={16} />
                        <span>PROJECT CASE STUDY</span>
                    </div>

                    <h1>{project.title}</h1>

                    <p className="project-details-intro">
                        {project.shortDescription}
                    </p>

                    <div className="project-details-tech">
                        {project.technologies.map((tech) => (
                            <span key={tech}>{tech}</span>
                        ))}
                    </div>

                    {project.github && project.github !== "#" && (
                        <div className="project-details-actions">
                            <p>{project.github}</p>
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="primary-btn"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17 0-1.56-.5-2.8-1.5-3.8.16-.38.65-1.79-.15-3.75 0 0-1.2-.38-3.9 1.45a13.3 13.3 0 0 0-7 0c-2.7-1.83-3.9-1.45-3.9-1.45-.8 1.96-.31 3.37-.15 3.75-1 1-1.5 2.24-1.5 3.8 0 5.77 3.35 6.79 6.5 7.17A4.8 4.8 0 0 0 8 18v4" /><path d="M4 20c-1.5 0-2.5-1-2.5-1" /></svg>
                                View on GitHub
                                <ExternalLink size={16} />
                            </a>
                        </div>
                    )}
                </header>


                {/* Overview */}
                {project.overview && (
                    <section className="case-study-section">

                        <div className="case-study-heading">
                            <span className="section-tag">OVERVIEW</span>
                            <h2>About the Project</h2>
                        </div>

                        <div className="case-study-text">
                            <p>{project.overview}</p>
                        </div>

                    </section>
                )}


                {/* How It Works */}
                {project.howItWorks?.length > 0 && (
                    <section className="case-study-section">

                        <div className="case-study-heading">
                            <span className="section-tag">HOW IT WORKS</span>
                            <h2>System Workflow</h2>
                        </div>

                        <div className="case-study-list">
                            {project.howItWorks.map((step, index) => (
                                <div
                                    className="case-study-list-item"
                                    key={step}
                                >
                                    <span className="case-study-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <Workflow size={18} />

                                    <p>{step}</p>
                                </div>
                            ))}
                        </div>

                    </section>
                )}


                {/* Architecture */}
                {project.architecture?.length > 0 && (
                    <section className="case-study-section">

                        <div className="case-study-heading">
                            <span className="section-tag">ARCHITECTURE</span>
                            <h2>Project Architecture</h2>
                        </div>

                        <div className="case-study-list">
                            {project.architecture.map((step, index) => (
                                <div
                                    className="case-study-list-item"
                                    key={step}
                                >
                                    <span className="case-study-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <Layers size={18} />

                                    <p>{step}</p>
                                </div>
                            ))}
                        </div>

                    </section>
                )}


                {/* Technology */}
                {project.detailedTechnologies?.length > 0 && (
                    <section className="case-study-section">

                        <div className="case-study-heading">
                            <span className="section-tag">TECHNOLOGY</span>
                            <h2>Technologies Used</h2>
                        </div>

                        <div className="technology-grid">
                            {project.detailedTechnologies.map((tech) => (
                                <div
                                    className="technology-group"
                                    key={tech.category}
                                >
                                    <h3>{tech.category}</h3>

                                    <div className="technology-items">
                                        {tech.items.map((item) => (
                                            <span key={item}>{item}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                    </section>
                )}


                {/* Features */}
                {project.features?.length > 0 && (
                    <section className="case-study-section">

                        <div className="case-study-heading">
                            <span className="section-tag">FEATURES</span>
                            <h2>What the System Does</h2>
                        </div>

                        <div className="case-study-list">
                            {project.features.map((feature, index) => (
                                <div
                                    className="case-study-list-item"
                                    key={feature}
                                >
                                    <span className="case-study-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <CheckCircle2 size={18} />

                                    <p>{feature}</p>
                                </div>
                            ))}
                        </div>

                    </section>
                )}


                {/* Challenges */}
                {project.challenges?.length > 0 && (
                    <section className="case-study-section">

                        <div className="case-study-heading">
                            <span className="section-tag">CHALLENGES</span>
                            <h2>Problems Solved</h2>
                        </div>

                        <div className="case-study-list">
                            {project.challenges.map((challenge, index) => (
                                <div
                                    className="case-study-list-item"
                                    key={challenge}
                                >
                                    <span className="case-study-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <CircleAlert size={18} />

                                    <p>{challenge}</p>
                                </div>
                            ))}
                        </div>

                    </section>
                )}


                {/* Learnings */}
                {project.learnings?.length > 0 && (
                    <section className="case-study-section">

                        <div className="case-study-heading">
                            <span className="section-tag">KEY LEARNINGS</span>
                            <h2>What I Learned</h2>
                        </div>

                        <div className="case-study-list">
                            {project.learnings.map((learning, index) => (
                                <div
                                    className="case-study-list-item"
                                    key={learning}
                                >
                                    <span className="case-study-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <Lightbulb size={18} />

                                    <p>{learning}</p>
                                </div>
                            ))}
                        </div>

                    </section>
                )}

            </div>
        </main>
    );
}

export default ProjectDetails;