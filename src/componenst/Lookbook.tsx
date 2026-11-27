export function Lookbook() {
    return (
        <section className="lookbook" id="lookbook">
            <div className="lookbook__top">
                <div className="lookbook__knit" data-reveal="left" aria-hidden="true" />
                <p className="lookbook__copy" data-reveal="up">
                    To redefine everyday style with effortless versatile and expressive fashion. We create
                    wearable art that empowers you to step out boldly and confidently every day, everywhere.
                </p>
                <span className="lookbook__dashes" aria-hidden="true" />
            </div>

            <div className="lookbook__stage">
                <div className="lookbook__main ph ph--lookbook" data-reveal="zoom" aria-hidden="true" />
                <div className="lookbook__card lookbook__card--top ph ph--card-red" data-reveal="right" aria-hidden="true" />
                <div className="lookbook__card lookbook__card--bottom ph ph--card-teal" data-reveal="left" aria-hidden="true" />
                <p className="lookbook__season" data-reveal="up">
                    Season
                    <br />
                    2025
                </p>
                <h2 className="lookbook__title" data-reveal="rise">
                    LOOKBOOK
                </h2>
            </div>

            <div className="lookbook__meta">
                <span>Collection</span>
                <span className="lookbook__meta-line" />
                <span>01</span>
            </div>
        </section>
    );
}
