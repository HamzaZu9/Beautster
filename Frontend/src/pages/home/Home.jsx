import "./Home.css";
import img1 from "@/assets/homeImages/Imge1.jpg";
import { useOutletContext } from "react-router-dom";
import { SERVICES } from "@/data/services";
export default function Home() {
    const { onBook } = useOutletContext();

    return (
        <div className="home">
            {/* HERO */}
            <section className="hero">
                <div className="hero__content">
                    <p className="hero__tag">Beauty appointments made easy</p>
                    <h2 className="hero__title">
                        Book your next <span>beauty</span> appointment in minutes.
                    </h2>
                    <p className="hero__desc">
                        Choose a service, pick a city, select a date & time — and you’re done.
                    </p>

                    <div className="hero__actions">
                        <button className="btn btn--primary" onClick={() => onBook("hair")}>
                            Book now
                        </button>

                        <button className="btn btn--ghost" onClick={() => onBook("massage")}>
                            Explore services
                        </button>
                    </div>

                    <div className="hero__chips">
                        <button className="chip" onClick={() => onBook("hair")}>Hair</button>
                        <button className="chip" onClick={() => onBook("nails")}>Nails</button>
                        <button className="chip" onClick={() => onBook("face-body")}>Face &amp; Body</button>
                    </div>
                </div>

                <div className="hero__image">
                    <img src={img1} alt="Beautster" />
                </div>
            </section>

            {/* SERVICES */}
            <section className="section">
                <div className="section__head">
                    <h3>Popular services</h3>
                    <p>Tap a service to book instantly.</p>
                </div>

                <div className="cards cards--with-images">
                    {SERVICES.map((s) => (
                        <button
                            key={s.id}
                            className="card"
                            onClick={() => onBook(s.value)}
                            type="button"
                        >
                            <div className="card__img">
                                <img src={s.image} alt={s.label} loading="lazy" />
                            </div>

                            <div className="card__body">
                                <h4>{s.label}</h4>
                                <p>{s.desc}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="section section--muted">
                <div className="section__head">
                    <h3>How it works</h3>
                </div>

                <div className="steps">
                    <div className="step">
                        <span className="step__num">1</span>
                        <div>
                            <h4>Pick a service</h4>
                            <p>Select what you need (Hair, Nails, Massage...).</p>
                        </div>
                    </div>

                    <div className="step">
                        <span className="step__num">2</span>
                        <div>
                            <h4>Choose date & time</h4>
                            <p>Pick the perfect slot in your city.</p>
                        </div>
                    </div>

                    <div className="step">
                        <span className="step__num">3</span>
                        <div>
                            <h4>Confirm booking</h4>
                            <p>Done — you’ll see your booking details instantly.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta">
                <h3>Ready to book?</h3>
                <p>Start with your favorite service and reserve your spot now.</p>
                <button className="btn btn--primary" onClick={() => onBook("hair")}>
                    Book an appointment
                </button>
            </section>
        </div>
    );
}
