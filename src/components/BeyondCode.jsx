import {
    Trophy,
    Car,
    Smartphone,
    Laptop,
    Heart,
    Sparkles,
    Camera,
    BookOpenCheck,
    BookOpenText,
    BookOpen,
    PaintBucket,
    SportShoe,
    PencilSparkles
} from "lucide-react";

import oneplusLogo from "../assets/oneplus.svg";
import vivoLogo from "../assets/vivo.svg";
import toyotaLogo from "../assets/toyota.svg";
import dellLogo from "../assets/dell.svg";
import hondaLogo from "../assets/honda.jpg";

function BeyondCode() {
    const hobbies = [
        {
            icon: <PencilSparkles size={24} />,
            title: "Drawing & Painting",
            description:
                "I enjoy drawing and painting as a creative way to express ideas and explore different styles.",
        },
        {
            icon: <BookOpenText size={24} />,
            title: "Reading",
            description:
                "I enjoy reading and discovering new ideas, perspectives, and topics that expand my knowledge.",
        },
        {
            icon: <Camera size={24} />,
            title: "Photography",
            description:
                "I enjoy capturing macro shots of plants and exploring landscapes through photography.",
        },
        {
            icon: <SportShoe size={24} />,
            title: "Outdoor Sports",
            description:
                "I enjoy playing outdoor sports, especially cricket and volleyball, with friends.",
        },

    ];

    const interests = [
        {
            icon: <Car size={24} />,
            title: "Automobiles",
            description:
                "I have a strong interest in automobiles, including cars and two-wheelers, with particular appreciation for brands such as Toyota and Honda.",
            brands: [
                {
                    name: "Toyota",
                    logo: toyotaLogo,
                },
                {
                    name: "Honda",
                    logo: hondaLogo,
                },
            ],
        },
        {
            icon: <Smartphone size={24} />,
            title: "Mobile Technology",
            description:
                "I enjoy exploring smartphones, mobile technology, and new innovations.",
            brands: [
                {
                    name: "OnePlus",
                    logo: oneplusLogo,
                },
                {
                    name: "Vivo",
                    logo: vivoLogo,
                },
            ],
        },
        {
            icon: <Laptop size={24} />,
            title: "Computing & Laptops",
            description:
                "I enjoy exploring computers, laptops, and hardware, with a particular preference for Dell devices.",
            brands: [
                {
                    name: "Dell",
                    logo: dellLogo,
                },
            ],
        },
    ];

    return (
        <section id="beyond-code" className="beyond-code section">
            <div className="container">

                <div className="section-heading">
                    <span className="section-tag">BEYOND CODE</span>

                    <h2 className="section-title">
                        A little more about me.
                    </h2>

                    <p className="section-description">
                        Beyond programming, these are some of the hobbies and interests
                        that I enjoy in my everyday life.
                    </p>
                </div>

                {/* Hobbies */}
                <div className="beyond-category">

                    <div className="beyond-category-heading">
                        <div className="beyond-category-label">
                            <Heart size={18} />
                            <h3>Hobbies</h3>
                        </div>

                        <span>{hobbies.length} activities</span>
                    </div>

                    <p className="beyond-category-description">
                        Things I enjoy doing in my free time.
                    </p>

                    <div className="hobbies-grid">
                        {hobbies.map((hobby) => (
                            <article
                                className="interest-card hobby-card"
                                key={hobby.title}
                            >
                                <div className="interest-icon">
                                    {hobby.icon}
                                </div>

                                <h3>{hobby.title}</h3>

                                <p>{hobby.description}</p>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Interests */}
                <div className="beyond-category">

                    <div className="beyond-category-heading">
                        <div className="beyond-category-label">
                            <Sparkles size={18} />
                            <h3>Interests</h3>
                        </div>

                        <span>{interests.length} areas</span>
                    </div>

                    <p className="beyond-category-description">
                        Topics and technologies that genuinely capture my curiosity.
                    </p>

                    <div className="interests-grid">
                        {interests.map((interest) => (
                            <article
                                className="interest-card interest-card-featured"
                                key={interest.title}
                            >
                                <div className="interest-icon">
                                    {interest.icon}
                                </div>

                                <h3>{interest.title}</h3>

                                <p>{interest.description}</p>

                                {interest.brands && (
                                    <div className="brand-section">
                                        <span className="brand-label">
                                            Brands I Like
                                        </span>

                                        <div className="brand-logos">
                                            {interest.brands.map((brand) => (
                                                <div
                                                    className="brand-logo-item"
                                                    key={brand.name}
                                                    title={brand.name}
                                                >
                                                    <img
                                                        src={brand.logo}
                                                        alt={`${brand.name} logo`}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

export default BeyondCode;