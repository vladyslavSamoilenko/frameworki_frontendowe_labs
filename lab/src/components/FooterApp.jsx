// import React from "react";


function FooterApp() {
return (
        <footer className="border-top mt-5 py-3">
            <div className="container d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-2">
                    <span>© {new Date().getFullYear()} WSEI</span>
                </div>
                <a href="mailto:vladyslav.samoilenko1@wsei.edu.pl">vladyslav.samoilenko1@wsei.edu.pl</a>
            </div>
        </footer>
    );
}

    
export default FooterApp;