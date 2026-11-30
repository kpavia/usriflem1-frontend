import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';


function Layout() {
    const { pathname } = useLocation();

    // Start each page at the top when navigating between routes.
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="site">
            <a className="skip-link" href="#main">Skip to content</a>
            <SiteHeader />
            <main id="main" className="site-main">
                <Outlet />
            </main>
            <SiteFooter />
        </div>
    );
}
export default Layout;
