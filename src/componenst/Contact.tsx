import { useState, type FormEvent } from "react";

export function Contact() {
    const [sent, setSent] = useState(false);

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSent(true);
    };

    return (
        <section className="contact" id="contact">
            <div className="contact__left">
                <h2 className="contact__title" data-reveal="up">
                    Get In Touch
                </h2>
                <div className="contact__lead" data-reveal="up">
                    <h3 className="contact__question">Have a Quick Questions?</h3>
                    <p className="contact__hint">Drop message &amp; we&apos;ll come back to you asap</p>
                </div>

                <form className="form" onSubmit={onSubmit} data-reveal="up">
                    <div className="form__row">
                        <label className="field">
                            <span className="field__label">Name</span>
                            <input className="field__input" type="text" name="name" required />
                        </label>
                        <label className="field">
                            <span className="field__label">Email</span>
                            <input className="field__input" type="email" name="email" required />
                        </label>
                    </div>

                    <label className="field">
                        <span className="field__label">Write your message</span>
                        <textarea className="field__input field__input--area" name="message" rows={3} required />
                    </label>

                    <label className="check">
                        <input className="check__input" type="checkbox" required />
                        <span className="check__box" aria-hidden="true" />
                        <span className="check__text">I agree on processing of my personal data</span>
                    </label>

                    <button className="pill-btn pill-btn--dark" type="submit">
                        Send Message
                    </button>

                    {sent && (
                        <p className="form__done" role="status">
                            Thank you! We will reply soon.
                        </p>
                    )}
                </form>
            </div>

            <div className="contact__photo ph ph--contact" data-reveal="clip" aria-hidden="true" />
        </section>
    );
}
