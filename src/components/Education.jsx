import {
    GraduationCap,
    CalendarDays,
    Building2,
    Award,
} from "lucide-react";

function Education() {
    return (
        <section id="education" className="education section">
            <div className="container">

                <div className="section-heading">
                    <span className="section-tag">EDUCATION</span>

                    <h2 className="section-title">
                        My academic background.
                    </h2>

                    <p className="section-description">
                        My academic journey and the foundation that shaped my technical
                        interests.
                    </p>
                </div>

                <div className="education-list">

                    {/* BTECH */}
                    <article className="education-card">
                        <div className="education-side">
                            <div className="education-icon">
                                <GraduationCap size={28} />
                            </div>
                            <div className="education-line"></div>
                        </div>

                        <div className="education-content">
                            <div className="education-top">
                                <div>
                                    <div className="education-level">
                                        <GraduationCap size={15} />
                                        <span>UNDERGRADUATE DEGREE</span>
                                    </div>

                                    <h3>Bachelor of Technology</h3>
                                    <h4>Computer Science & Engineering</h4>
                                </div>

                                <div className="education-date">
                                    <CalendarDays size={15} />
                                    <span>2022 – 2026</span>
                                </div>
                            </div>

                            <div className="education-institute">
                                <Building2 size={16} />
                                <span>Navrachana University, Gujarat, India</span>
                            </div>

                            <div className="education-score">
                                <Award size={15} />
                                <strong>CGPA:</strong> 8.18
                            </div>

                            <p className="education-description">
                                Studied core computer science concepts including programming,
                                data structures and algorithms, databases, operating systems,
                                computer networks, software engineering, and artificial
                                intelligence.
                            </p>
                        </div>
                    </article>

                    {/* HSC */}
                    <article className="education-card">
                        <div className="education-side">
                            <div className="education-icon">
                                <GraduationCap size={28} />
                            </div>
                            <div className="education-line"></div>
                        </div>

                        <div className="education-content">
                            <div className="education-top">
                                <div>
                                    <div className="education-level">
                                        <GraduationCap size={15} />
                                        <span>HIGHER SECONDARY</span>
                                    </div>

                                    <h3>Higher Secondary Education (HSC)</h3>
                                    <h4>Science</h4>
                                </div>

                                <div className="education-date">
                                    <CalendarDays size={15} />
                                    <span>2020 – 2022</span>
                                </div>
                            </div>

                            <div className="education-institute">
                                <Building2 size={16} />
                                <span>Utkarsh Vidyalaya, Gujarat, India</span>
                            </div>

                            <div className="education-score">
                                <Award size={15} />
                                <strong>Percentage:</strong> 67.79%

                                <span className="score-divider">|</span>

                                <strong>Percentile:</strong> 82.98
                            </div>

                            <p className="education-description">
                                Completed Higher Secondary Education in the Science stream
                                (PCM). Developed a strong foundation in analytical subjects,
                                preparing for a career in engineering.
                            </p>
                        </div>
                    </article>

                    {/* SSC */}
                    <article className="education-card">
                        <div className="education-side">
                            <div className="education-icon">
                                <GraduationCap size={28} />
                            </div>
                            <div className="education-line"></div>
                        </div>

                        <div className="education-content">
                            <div className="education-top">
                                <div>
                                    <div className="education-level">
                                        <GraduationCap size={15} />
                                        <span>SECONDARY EDUCATION</span>
                                    </div>

                                    <h3>Secondary Education (SSC)</h3>
                                </div>

                                <div className="education-date">
                                    <CalendarDays size={15} />
                                    <span>2020</span>
                                </div>
                            </div>

                            <div className="education-institute">
                                <Building2 size={16} />
                                <span>Utkarsh Vidyalaya, Gujarat, India</span>
                            </div>

                            <div className="education-score">
                                <Award size={15} />
                                <strong>Percentage:</strong> 82.98%

                                <span className="score-divider">|</span>

                                <strong>Percentile:</strong> 97.64
                            </div>

                            <p className="education-description">
                                Completed Secondary Education with an emphasis on science
                                and mathematics, consistently maintaining strong academic
                                performance.
                            </p>
                        </div>
                    </article>

                </div>
            </div>
        </section>
    );
}

export default Education;