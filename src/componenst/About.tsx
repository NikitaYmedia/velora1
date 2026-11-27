export function About() {
    return (
        <section className="about" id="about">
            <div className="about__text" data-reveal="left">
                <h2 className="about__year">2025.</h2>
                <p className="about__copy">
                    We design contemporary fashion that celebrates individuality. Every piece is crafted
                    with care, blending trend forward style with the comfort you need for everyday life.
                </p>
            </div>
            <div className="about__photo ph ph--portrait" data-reveal="clip" aria-hidden="true" />
        </section>
    );
}
