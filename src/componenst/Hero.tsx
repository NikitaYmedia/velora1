export function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero__photo ph ph--hero" aria-hidden="true" />

            <header className="header">
                <nav className="header__col header__col--left" aria-label="Primary">
                    <a href="#home">Home</a>
                    <a href="#collection">New Arrivals</a>
                    <a href="#collection">Clothing</a>
                </nav>

                <a className="header__logo" href="#home">
                    VELORA
                </a>

                <nav className="header__col header__col--right" aria-label="Secondary">
                    <a href="#services">Services</a>
                    <div className="header__stack">
                        <a href="#lookbook">Brands</a>
                        <a href="#collection">Cart (2)</a>
                    </div>
                </nav>
            </header>

            <div className="hero__stat">
                <span className="hero__stat-number" aria-label="320k">
                    <span className="hero__stat-count" />
                </span>
                <span className="hero__stat-label">Influenced people</span>
            </div>

            <div className="hero__new">
                <span className="hero__new-text">
                    New Collection
                    <br />
                    2025
                </span>
                <a className="circle-btn circle-btn--ghost circle-btn--right" href="#collection" aria-label="Go to collection" />
            </div>

            <div className="hero__socials">
                <a className="social social--instagram" href="#" aria-label="Instagram" />
                <a className="social social--youtube" href="#" aria-label="YouTube" />
                <a className="social social--x" href="#" aria-label="X" />
            </div>

            <div className="hero__content">
                <h1 className="hero__title">
                    <span className="hero__line">
                        <span className="word">Where</span> <span className="word">Fashion</span>
                    </span>
                    <span className="hero__line">
                        <span className="word">Meets</span> <span className="word">Expression.</span>
                    </span>
                </h1>
                <div className="hero__sub">
                    <span className="hero__rule" />
                    <p>
                        Explore a collection designed to blend modern trends with timeless comfort crafted
                        for the confident
                    </p>
                </div>
            </div>
        </section>
    );
}
