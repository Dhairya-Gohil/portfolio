import { ArrowUpRight, FolderKanban } from "lucide-react";
import { Link } from "react-router-dom";
import projects from "../data/projects";

function Projects() {
    return (
        <section id="projects" className="projects section">
            <div className="container">
                <div className="section-heading projects-heading">
                    <span className="section-tag">PROJECTS</span>

                    <h2 className="section-title">
                        Things I've built.
                    </h2>

                    <p className="section-description">
                        A selection of projects where I've applied my programming and
                        problem-solving skills to build practical solutions.
                    </p>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <article className="project-card" key={project.id}>
                            <div className="project-card-top">
                                <span className="project-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <div className="project-icon">
                                    <FolderKanban size={20} />
                                </div>
                            </div>

                            <div className="project-content">
                                <h3>{project.title}</h3>

                                <p>{project.shortDescription}</p>
                            </div>

                            <div className="project-tech">
                                {project.technologies.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>

                            <Link
                                to={`/projects/${project.id}`}
                                className="project-link"
                                aria-label={`View details for ${project.title}`}
                            >
                                <span>View Details</span>
                                <ArrowUpRight size={18} />
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;