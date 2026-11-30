import { Link, NavLink } from 'react-router-dom';


function SiteHeader() {
    const navClass = ({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`;

    return (
        <header className="site-header">
            <div className="container-site site-header__inner">
                <Link to="/" className="wordmark">
                    <span className="wordmark__name">US RIFLE M1<span className="wordmark__tld">.COM</span></span>
                    <span className="wordmark__tagline">The website for M1 Garand enthusiasts</span>
                </Link>
                <nav className="site-nav" aria-label="Main">
                    <NavLink to="/serial-number-data" className={navClass}>Serial Lookup</NavLink>
                    <NavLink to="/srs-lookup/" className={navClass}>SRS Lookup</NavLink>
                    <NavLink to="/videos" className={navClass}>Training Films</NavLink>
                    <a href="#sources" className="site-nav__link">Sources</a>
                </nav>
            </div>
        </header>
    );
}
export default SiteHeader;
