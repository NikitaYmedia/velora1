import { useState } from "react";
import { filters, products, type Category } from "../data/content";

export function Collection() {
    const [active, setActive] = useState<"All" | Category>("All");
    const [query, setQuery] = useState("");

    const visible = products.filter((p) => {
        const byFilter = active === "All" || p.categories.includes(active);
        const byQuery = p.name.toLowerCase().includes(query.trim().toLowerCase());
        return byFilter && byQuery;
    });

    return (
        <section className="collection" id="collection">
            <h2 className="collection__title" data-reveal="up">
                Explore Our Collection
            </h2>

            <div className="collection__bar" data-reveal="up">
                <div className="chips" role="tablist" aria-label="Filter products">
                    {filters.map((f) => (
                        <button
                            key={f}
                            type="button"
                            role="tab"
                            aria-selected={active === f}
                            className={active === f ? "chip chip--active" : "chip"}
                            onClick={() => setActive(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <label className="search">
                    <span className="search__icon" aria-hidden="true" />
                    <input
                        className="search__input"
                        type="search"
                        placeholder="Search Product..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </label>
            </div>

            <ul className="products">
                {visible.map((p) => (
                    <li className="product" key={p.id} data-reveal="up">
                        <div className={`product__image ph ph--product ph--${p.id}`} aria-hidden="true" />
                        <div className="product__row">
                            <div>
                                <h3 className="product__name">{p.name}</h3>
                                <p className="product__price">${p.price}</p>
                            </div>
                            <button className="circle-btn circle-btn--light" type="button" aria-label={`Open ${p.name}`} />
                        </div>
                    </li>
                ))}
            </ul>

            {visible.length === 0 && <p className="collection__empty">Nothing found. Try another filter.</p>}
        </section>
    );
}