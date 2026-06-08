import React, { useEffect } from "react";
import "./Home.css";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";



export default function HomePage() {
    const navigate = useNavigate();

    const properties = [
        { id: 1, title: "Modern Family Home", type: "House", price: 550000, address: "123 Elm Street, Springfield, IL", description: "4-bedroom home with a large backyard and modern features.", imageUrl: "b1.jpg" },
        { id: 2, title: "Luxury Condo", type: "Condo", price: 750000, address: "456 Ocean Ave, Miami, FL", description: "Oceanfront condo with 2 bedrooms and stunning views.", imageUrl: "b4.jpg" },
        { id: 3, title: "Skyline Towers", type: "Apartment", price: 320000, address: "789 Pine Road, Asheville, NC", description: "Charming 2-bedroom cottage in a peaceful neighborhood.", imageUrl: "b2.jpg" },
        { id: 4, title: "Colonial Modern Duplex", type: "Duplex", price: 320000, address: "89 Oak Lane, Rivertown, CA 90210", description: "Modern 3-Bedroom Duplex with Private Terrace and Spacious Living Area.", imageUrl: "b3.jpg" },
        { id: 5, title: "Heritage Craftsman", type: "House", price: 320000, address: "77 Willow Park Road, Fairview, FL 33001", description: "Elegant 3-Bedroom Craftsman Home with Timeless Architecture.", imageUrl: "b6.jpg" },
        { id: 6, title: "Classic Studio Apartment", type: "Studio", price: 320000, address: "45 Rosewood Avenue, Springfield, IL 62704", description: "Bright and Airy Studio Ideal for Single Living or a Starter Home.", imageUrl: "b5.jpg" },
        { id: 7, title: "Luxury Villa", type: "Villa", price: 1200000, address: "12 Palm Beach Road, Malibu, CA", description: "Exclusive 5-Bedroom Villa with private pool and sea view.", imageUrl: "villa.jpg" },
        { id: 8, title: "Penthouse Suite", type: "Penthouse", price: 950000, address: "500 Downtown Ave, New York, NY", description: "Stylish penthouse with skyline views and modern interiors.", imageUrl: "penthouse.jpg" },
        { id: 9, title: "Farmhouse Retreat", type: "Farmhouse", price: 480000, address: "77 Greenfield Road, Dallas, TX", description: "Rustic farmhouse with open land, ideal for peaceful living.", imageUrl: "farmhouse.jpg" },
    ];

    useEffect(() => {
        const existingProperties = localStorage.getItem("properties");
        if (!existingProperties) {
            localStorage.setItem("properties", JSON.stringify(properties));
        }
    }, []);

    return (
        <div className="homepage">
            {/* Hero Section with Overlay */}
            <section className="home-hero">
                <div className="overlay">
                    <h1>Find Your Dream Home</h1>
                    <p>Trusted Brokerage Services for Buyers & Sellers</p>
                    <button onClick={() => navigate("/login")} style={{ marginTop: "20px", padding: "12px 25px", borderRadius: "10px", border: "none", background: "linear-gradient(135deg,#6a11cb,#2575fc)", color: "#fff", cursor: "pointer", fontSize: "16px" }}>Get Started</button>
                </div>
            </section>

            {/* Navbar */}
            <Navbar />


            {/* Features Section */}
            <section className="features">
                <div className="feature">
                    <h2>🏡 Buy Property</h2>
                    <p>Explore verified listings and buy your perfect home with ease.</p>
                </div>
                {/* <div className="feature">
                    <h2>💰 Sell Property</h2>
                    <p>List your property and connect with genuine buyers quickly.</p>
                </div> */}
                <div className="feature">
                    <h2>🔍 Easy Search</h2>
                    <p>Filter homes by location, price, and amenities in seconds.</p>
                </div>
            </section>

            {/* Call to Action */}
            <section className="cta">
                <h2>Ready to make your move?</h2>
                <button onClick={() => navigate("/Contact")}>Contact Us</button>
            </section>

            {/* Footer */}
            <footer className="footer" id="contact">
                <div className="footer-container">
                    <div className="footer-about">
                        <h3>HomeBroker</h3>
                        <p>
                            Your trusted partner in buying and selling homes. We make property
                            transactions smooth and hassle-free.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#hero">Home</a></li>
                            <li><a href="#features">Services</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#contact">Contact</a></li>
                            <li><a href="#login">LoginPage</a></li>
                            <li><a href="#register">RegisterPage</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h3>Contact Us</h3>
                        <p>Email: support@homebroker.com</p>
                        <p>Phone: +91 98765 43210</p>
                        <p>Address: 123 Real Estate Street, Mumbai</p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2025 HomeBroker. All Rights Reserved.</p>
                </div>
            </footer>

        </div>
    );
}
