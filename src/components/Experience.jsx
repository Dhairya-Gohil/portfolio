import {
    BriefcaseBusiness,
    CalendarDays,
    Building2,
} from "lucide-react";

function Experience() {
    return (
        <section id="experience" className="experience section">
            <div className="container">

                <div className="section-heading">
                    <span className="section-tag">EXPERIENCE</span>

                    <h2 className="section-title">
                        Where I've gained experience.
                    </h2>

                    <p className="section-description">
                        My professional experience and opportunities where I've applied
                        technical skills to real-world development.
                    </p>
                </div>

                <div className="experience-list">
                    <article className="experience-card">

                        {/* Timeline Accent */}
                        <div className="experience-side">
                            <div className="experience-icon">
                                <BriefcaseBusiness size={24} />
                            </div>

                            <div className="experience-line"></div>
                        </div>

                        <div className="experience-content">

                            <div className="experience-top">

                                <div className="experience-title-group">
                                    <div className="experience-company">
                                        <Building2 size={15} />
                                        <span>Vasudhaiva AI Solutions LLP</span>
                                    </div>

                                    <h3>Software Development Intern</h3>
                                </div>

                                <div className="experience-date">
                                    <CalendarDays size={15} />
                                    <span>Jan 2026 - May 2026</span>
                                </div>

                            </div>

                            <p className="experience-description">
                                Worked on production-oriented software development, contributing
                                to REST APIs and multi-tenant web platform functionality.
                                Gained practical experience with backend development,
                                application architecture, debugging, and collaborative
                                development workflows.
                            </p>

                            <div className="experience-tech">
                                <span>REST APIs</span>
                                <span>Backend Development</span>
                                <span>Web Development</span>
                                <span>PostgreSQL</span>
                                <span>React JS</span>
                                <span>Postman</span>
                            </div>

                        </div>
                    </article>
                </div>

            </div>
        </section>
    );
}

export default Experience;