import { Link } from 'react-router-dom';
import johnGarand from '../assets/john_garand.jpg';
import LookupForm from '../components/LookupForm';


function HomePage() {
    return (
        <>
            <title>US Rifle M1 — M1 Garand Serial Number Lookup</title>

            <section className="hero container-site">
                <div className="hero__copy">
                    <span className="eyebrow">WWII Production Reference</span>
                    <h1 className="hero__title">When was your Garand made?</h1>
                    <p className="hero__lead">
                        Enter a receiver serial number to see its month and year of manufacture
                        and the correct drawing numbers for its parts.
                    </p>
                    <LookupForm variant="card" />
                </div>

                <figure className="hero__figure">
                    <div className="print-frame">
                        <img src={johnGarand} alt="John C. Garand holding an M1 rifle" />
                    </div>
                    <figcaption>John C. Garand, designer of the M1 rifle.</figcaption>
                </figure>
            </section>

            <section className="band">
                <div className="band__inner container-site">
                    <h2>Explore the archive</h2>
                    <div className="card-grid">
                        <Link className="nav-card" to="/serial-number-data">
                            <span className="nav-card__num">01</span>
                            <span className="nav-card__title">Serial Number Lookup</span>
                            <span className="nav-card__text">Production date and possible correct parts drawing numbers for Springfield Armory and Winchester rifles.</span>
                        </Link>
                        <Link className="nav-card" to="/srs-lookup/">
                            <span className="nav-card__num">02</span>
                            <span className="nav-card__title">SRS Lookup</span>
                            <span className="nav-card__text">Search serial numbers documented by the Springfield Research Service: dates, models, and usage.</span>
                        </Link>
                        <Link className="nav-card" to="/videos">
                            <span className="nav-card__num">03</span>
                            <span className="nav-card__title">Training Films</span>
                            <span className="nav-card__text">Wartime US Army training films, maintenance walkthroughs, and production history.</span>
                        </Link>
                        <a className="nav-card" href="#sources">
                            <span className="nav-card__num">04</span>
                            <span className="nav-card__title">Sources</span>
                            <span className="nav-card__text">Where the production data comes from, plus links to collector organizations.</span>
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
export default HomePage;
