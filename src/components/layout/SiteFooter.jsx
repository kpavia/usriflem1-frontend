import gcaLogo from '../../assets/gca_logo.png';
import cmpLogo from '../../assets/cmp_logo.png';

// Set this to your GitHub profile or repo URL to show a link in the footer.
const GITHUB_URL = 'https://github.com/kpavia';


function SiteFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer" id="sources">
            <div className="container-site site-footer__top">
                <div className="site-footer__about">
                    <span className="site-footer__name">US RIFLE M1.COM</span>
                    <p>
                        Production data is educational and used under fair use from research
                        by Bruce Canfield and Scott Duff. Always verify against the published references.
                    </p>
                </div>
                <div className="site-footer__resources">
                    <span className="eyebrow eyebrow--light">Collector resources</span>
                    <div className="resource-links">
                        <a className="resource-link" href="https://thegca.org/" target="_blank" rel="noopener noreferrer">
                            <img src={gcaLogo} alt="" width="40" height="40" />
                            Garand Collectors Association
                        </a>
                        <a className="resource-link" href="https://thecmp.org/" target="_blank" rel="noopener noreferrer">
                            <img src={cmpLogo} alt="" width="40" height="40" />
                            Civilian Marksmanship Program
                        </a>
                    </div>
                </div>
            </div>
            <div className="container-site site-footer__bottom">
                <span>© {year} usriflem1.com</span>
                <span>
                    Built by Kenny Pavia
                    {GITHUB_URL && <> · <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a></>}
                </span>
            </div>
        </footer>
    );
}
export default SiteFooter;
