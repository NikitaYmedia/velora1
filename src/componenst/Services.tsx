import { useState } from "react";
import { services } from "../data/content";

export function Services() {
    const [active, setActive] = useState(1);

    return (
        <section className="services" id="services">
            <div className="services__head" data-reveal="up">
                <h2 className="services__title">Our Fashion Services</h2>
                <a className="pill-btn pill-btn--light" href="#contact">
                    Get Started
                </a>
            </div>

            <div className="services__body">
                <div className="services__feature" data-reveal="left">
                    <div className="services__photo ph ph--service" aria-hidden="true" />
                    <p className="services__copy">
                        Our collection blends the charm of the past with today&apos;s trends. From 70s flair to
                        90s minimalism we bring you fashion that
                    </p>
                </div>

                <ul className="services__list">
                    {services.map((name, i) => (
                        <li
                            key={name}
                            className={active === i ? "service service--active" : "service"}
                            data-reveal="up"
                            onMouseEnter={() => setActive(i)}
                        >
                            <button type="button" className="service__row" onClick={() => setActive(i)}>
                                <span className="service__name">{name}</span>
                                <span className="circle-btn circle-btn--dark" aria-hidden="true" />
                            </button>
                            <div className="service__thumb ph ph--thumb" aria-hidden="true" />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
