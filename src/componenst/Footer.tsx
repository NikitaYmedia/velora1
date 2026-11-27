import { useState, type FormEvent } from "react";

export function Footer() {
    const [subscribed, setSubscribed] = useState(false);

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubscribed(true);
    };

    return (
        <footer className="footer">
            <div className="footer__glow" aria-hidden="true" />

            <div className="footer__top">
                <div className="footer__about" data-reveal="up">
                    <h2 className="footer__headline">
                        Accompany Your Days By
                        <br />
                        Expressing Your Style With Fashion
                    </h2>
                    <p className="footer__lead">Explore our selection of high quality fashion pieces Company</p>
                </div>

                <div className="footer__cols" data-reveal="up">
                    <div className="footer__col">
                        <h3 className="footer__col-title">Company</h3>
                    </div>
                    <div className="footer__col">
                        <h3 className="footer__col-title">Navigations</h3>
                        <a href="#home">Home</a>
                        <a href="#about">Why our brand</a>
                        <a href="#collection">Collections</a>
                        <a href="#contact">Contact us</a>
                    </div>
                    <div className="footer__col">
                        <h3 className="footer__col-title">About us</h3>
                        <a href="#about">Our company</a>
                        <a href="#about">Our mission</a>
                        <a href="#lookbook">Blog</a>
                    </div>
                </div>

                <form className="footer__news" onSubmit={onSubmit} data-reveal="up">
                    <h3 className="footer__news-title">Stay updated with the latest news and offers!</h3>
                    <div className="footer__news-row">
                        <input
                            className="footer__news-input"
                            type="email"
                            placeholder="Send email to us"
                            aria-label="Email"
                            required
                        />
                        <button className="circle-btn circle-btn--light-solid" type="submit" aria-label="Subscribe" />
                    </div>
                    {subscribed && <p className="form__done">You are subscribed!</p>}
                </form>
            </div>

            <div className="footer__brand" data-reveal="rise">
                VELORA
            </div>

            <div className="footer__bottom">
                <span>©2025 All Rights Reserved</span>
                <a href="mailto:hellovelora@gmail.com">hellovelora@gmail.com</a>
            </div>
        </footer>
    );
}
