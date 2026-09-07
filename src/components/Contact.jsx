import {
    Mail,
    Phone,
    Send,
    MapPin,
} from "lucide-react";
import {
    useForm,
    ValidationError,
} from "@formspree/react";

function Contact() {
    const [state, handleSubmit] = useForm("mrpgqkqe");

    if (state.succeeded) {
        return (
            <section id="contact" className="contact section">
                <div className="container">
                    <div className="section-heading">
                        <span className="section-tag">CONTACT</span>

                        <h2 className="section-title">
                            Let's connect.
                        </h2>

                        <p className="section-description">
                            Thanks for reaching out. Your message has been sent
                            successfully.
                        </p>
                    </div>

                    <div className="contact-success">
                        <h3>Message sent successfully.</h3>

                        <p>
                            Thank you for getting in touch. I'll get back to you
                            as soon as possible.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="contact" className="contact section">
            <div className="container">

                <div className="section-heading">
                    <span className="section-tag">CONTACT</span>

                    <h2 className="section-title">
                        Let's connect.
                    </h2>

                    <p className="section-description">
                        Have a project, opportunity, or just want to get in touch?
                        Feel free to reach out.
                    </p>
                </div>

                <div className="contact-grid">

                    {/* Contact Information */}
                    <div className="contact-info">
                        <h3>Get in touch</h3>

                        <p>
                            I'm always open to discussing new opportunities,
                            interesting projects, or technology-related ideas.
                        </p>

                        <div className="contact-details">

                            <a
                                href="mailto:gohildhairya1004@gmail.com"
                                className="contact-item"
                            >
                                <div className="contact-icon">
                                    <Mail size={20} />
                                </div>

                                <div>
                                    <span>Email</span>
                                    <strong>
                                        gohildhairya1004@gmail.com
                                    </strong>
                                </div>
                            </a>

                            <a
                                href="tel:+917859898422"
                                className="contact-item"
                            >
                                <div className="contact-icon">
                                    <Phone size={20} />
                                </div>

                                <div>
                                    <span>Phone</span>
                                    <strong>
                                        +91 78598 98422
                                    </strong>
                                </div>
                            </a>

                            <div className="contact-item">
                                <div className="contact-icon">
                                    <MapPin size={20} />
                                </div>

                                <div>
                                    <span>Location</span>
                                    <strong>Gujarat, India</strong>
                                </div>
                            </div>

                        </div>

                        <div className="contact-socials">

                            <a
                                href="https://github.com/Dhairya-Gohil"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17 0-1.56-.5-2.8-1.5-3.8.16-.38.65-1.79-.15-3.75 0 0-1.2-.38-3.9 1.45a13.3 13.3 0 0 0-7 0c-2.7-1.83-3.9-1.45-3.9-1.45-.8 1.96-.31 3.37-.15 3.75-1 1-1.5 2.24-1.5 3.8 0 5.77 3.35 6.79 6.5 7.17A4.8 4.8 0 0 0 8 18v4" />
                                    <path d="M4 20c-1.5 0-2.5-1-2.5-1" />
                                </svg>
                            </a>

                            <a
                                href="#"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                    <rect width="4" height="12" x="2" y="9" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                            </a>

                        </div>
                    </div>

                    {/* Contact Form */}
                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-group">
                            <label htmlFor="name">
                                Name
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Your name"
                                required
                            />

                            <ValidationError
                                prefix="Name"
                                field="name"
                                errors={state.errors}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">
                                Email
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="your@email.com"
                                required
                            />

                            <ValidationError
                                prefix="Email"
                                field="email"
                                errors={state.errors}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">
                                Message
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                rows="6"
                                placeholder="Tell me about your project or opportunity..."
                                required
                            ></textarea>

                            <ValidationError
                                prefix="Message"
                                field="message"
                                errors={state.errors}
                            />
                        </div>

                        {state.errors && (
                            <ValidationError
                                errors={state.errors}
                            />
                        )}

                        <button
                            type="submit"
                            className="primary-btn contact-submit"
                            disabled={state.submitting}
                        >
                            {state.submitting
                                ? "Sending..."
                                : "Send Message"}

                            <Send size={17} />
                        </button>

                    </form>

                </div>
            </div>
        </section>
    );
}

export default Contact;