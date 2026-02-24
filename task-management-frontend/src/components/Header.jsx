import React from "react";
import "../styles/header.css";

function Header() {
    return (
        <header className="header">
            <div className="container header-inner">

                {/* Logo */}
                <div className="logo">
                    <span className="logo-icon">✺</span>
                    <span className="logo-text">Swiftcredit.</span>
                </div>

                {/* Navigation */}
                <nav className="nav">
                    <a href="#">Home</a>
                    <a href="#">Credit Cards</a>
                    <a href="#">Benefits</a>
                    <a href="#">How it Works</a>
                    <a href="#">FAQs</a>
                    <a href="#">Contact Us</a>
                </nav>

                {/* CTA Button */}
                <div className="cta">
                    <button>Apply Now</button>
                </div>

            </div>
        </header>
    );
}

export default Header;