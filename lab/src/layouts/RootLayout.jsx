import NavBarMenuApp from "../components/NavBarMenuApp.jsx";
import FooterApp from "../components/FooterApp.jsx";
import { Outlet } from "react-router";


function RootLayout({ children }) {
    return (
        <div className="d-flex flex-column min-vh-100">
            <NavBarMenuApp />
                <main className="flex-fill">
                <Outlet />
                </main>
            <FooterApp />
        </div>
    );
}


export default RootLayout;