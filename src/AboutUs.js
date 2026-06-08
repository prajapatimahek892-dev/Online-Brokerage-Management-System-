import React from "react";
import "./AboutUs.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

const AboutUs = () => {
  return (
    <div className="about-page">
      <Navbar/>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="overlay">
          <h1>About Us</h1>
          <p>Connecting Buyers with Their Dream Homes</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <h2>Our Story</h2>
        <p>
          As a trusted home broker, we focus on one mission: helping buyers find
          their dream homes without the stress of dealing directly with sellers.
          We take care of negotiations, verification, and every detail so that
          you enjoy a smooth, transparent journey to home ownership.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <h2>Why Choose Us?</h2>
        <div className="choose-grid">
          <div className="choose-card">
            <h3>Trusted Broker</h3>
            <p>
              We work exclusively with verified sellers so buyers never worry
              about fraud or hidden issues.
            </p>
          </div>
          <div className="choose-card">
            <h3>Hassle-Free Process</h3>
            <p>
              Buyers don’t need to communicate with sellers — we handle
              everything for you.
            </p>
          </div>
          <div className="choose-card">
            <h3>Personalized Service</h3>
            <p>
              Every buyer has unique needs — we provide tailored guidance from
              browsing to keys-in-hand.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step-card">
            <span className="step-number">1</span>
            <h3>Browse Homes</h3>
            <p>
              Explore our wide range of verified property listings, tailored to
              your needs.
            </p>
          </div>
          <div className="step-card">
            <span className="step-number">2</span>
            <h3>Contact Us</h3>
            <p>
              Found a property you like? Reach out to us directly – we’re here
              to help.
            </p>
          </div>
          <div className="step-card">
            <span className="step-number">3</span>
            <h3>We Handle Sellers</h3>
            <p>
              No need to talk to sellers – we negotiate, verify, and manage
              everything for you.
            </p>
          </div>
          <div className="step-card">
            <span className="step-number">4</span>
            <h3>Get Your Keys</h3>
            <p>
              Enjoy a smooth, transparent process until you step into your dream
              home.
            </p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="team">
        <h2>Meet Our Experts</h2>
        <div className="team-grid">
          <div className="team-member">
          <img src="/testimonials/testimonials-4.jpg" alt="Broker 1" />
            <h3>Rajesh Kumar</h3>
            <p>Senior Property Advisor</p>
          </div>
          <div className="team-member">
            <img src="/testimonials/testimonials-3.jpg" alt="Broker 2" />
            <h3>Anita Sharma</h3>
            <p>Client Relations Manager</p>
          </div>
          <div className="team-member">
            <img src="/testimonials/testimonials-1.jpg" alt="Broker 3" />
            <h3>Mohit Verma</h3>
            <p>Legal & Documentation Expert</p>
          </div>
        </div>
      </section>

          {/* Call To Action */}
      <section className="cta">
        <h2>Ready to Find Your Dream Home?</h2>
        <p>
          Let us guide you every step of the way — from browsing listings to
          getting your keys.
        </p>
        <button
          className="cta-btn"
          onClick={() => (window.location.href = "/contact")}
        >
          Contact Us Today
        </button>
      </section>

     <Footer/>

    </div>
  );
};

export default AboutUs;


// import React, { useState } from 'react';
// import './AboutUs.css';


// const AboutUs = () => {
//   const [showMore, setShowMore] = useState(false);
//   const toggleMoreInfo = () => {
//     setShowMore(!showMore);
    
//   };

//   return (
//     <div className="about-container">
//       <h1>About Us</h1>
//       <p className="intro">
//         Welcome to HomeConnect — your trusted online home brokerage system. We help buyers, sellers, 
//         and renters connect seamlessly in a secure digital real estate environment.
//       </p>

//       <h2>Our Mission</h2>
//       <p>
//         To simplify and digitize real estate transactions by connecting people with the perfect homes, 
//         through an efficient and transparent platform.
//       </p>

//       <h2>Our Vision</h2>
//       <p>
//         To become the leading online real estate platform in the country, offering unmatched convenience, 
//         trust, and value for all home buyers and sellers.
//       </p>

//       <h2>What We Offer</h2>
//       <ul>
//         <li>Property Listing and Discovery</li>
//         <li>Virtual Home Tours</li>
//         <li>Brokerage and Negotiation Tools</li>
//         <li>Secure Online Transactions</li>
//         <li>Verified Agent Network</li>
//       </ul>

//       <button className="toggle-button" onClick={toggleMoreInfo}>
//         {showMore ? 'Show Less' : 'Read More'}
//       </button>

//       {showMore && (
//         <div className="more-info">
//           <h2>Why Choose HomeConnect?</h2>
//           <p>
//             Unlike traditional agencies, HomeConnect brings technology and convenience together. Our AI-powered search 
//             filters, real-time chat with agents, and instant document processing help close deals faster.
//           </p>
//           <p>
//             We also ensure every property is verified and every agent is licensed, so our users feel confident 
//             every step of the way.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AboutUs;
