import React from 'react';
import './HomePage1.css';

const featuredProperties = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1572120360610-d971b9c7c92b',
    title: '$500,000 - New York, NY',
    description: '3 Bed · 2 Bath · 1,800 sqft',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
    title: '$750,000 - Los Angeles, CA',
    description: '4 Bed · 3 Bath · 2,400 sqft',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914',
    title: '$620,000 - Austin, TX',
    description: '3 Bed · 2 Bath · 2,000 sqft',
  },
];

function HomePage1() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <h1>Home Brokerage System</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">Buy</a>
          <a href="#">Sell</a>
          <a href="#">Sign Up</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2>Find Your Dream Home</h2>
        <p>Search verified listings directly from our online brokerage.</p>
        <div className="search-bar">
          <input type="text" placeholder="City or ZIP code" />
          <select>
            <option>Property Type</option>
            <option>House</option>
            <option>Condo</option>
            <option>Apartment</option>
          </select>
          <input type="text" placeholder="Price Range" />
          <button>Search</button>
        </div>
      </section>

      {/* Overview */}
      <section className="overview">
        <h3>All-in-One Real Estate Platform</h3>
        <p>We handle listings, visits, negotiations, and paperwork. All online.</p>
      </section>

      {/* Featured Properties */}
      <section className="featured">
        <h3>Featured Properties</h3>
        <div className="property-grid">
          {featuredProperties.map((property) => (
            <div key={property.id} className="property-card">
              <img src={property.image} alt={property.title} />
              <h4>{property.title}</h4>
              <p>{property.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Actions */}
      <section className="ctas">
        <h3>Ready to Get Started?</h3>
        <button>Buy a Home</button>
        <button>Sell with Us</button>
        <button>Sign Up</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Home Brokerage System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default HomePage1;
