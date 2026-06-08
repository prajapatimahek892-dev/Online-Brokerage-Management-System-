import React from 'react';

const HomePage = () => {
  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>Boomerang</div>
        <ul style={styles.navLinks}>
          {['Home', 'Pages', 'Portfolio', 'Blog', 'Shop', 'Components'].map((item, i) => (
            <li key={i} style={styles.navItem}>{item}</li>
          ))}
        </ul>
      </nav>

      {/* Hero Section */}
      <header style={styles.heroSection}>
        <div style={styles.overlay}>
          <div style={styles.heroContent}>
            <h1 style={styles.heading}>
              Your customers will love you<br />one minute from now.
            </h1>
            <p style={styles.subtext}>
              See how your users experience your website in realtime or view trends to see
              any changes in performance over time.
            </p>
            <div style={styles.buttonGroup}>
              <button style={styles.primaryButton}>Get Started</button>
              <button style={styles.secondaryButton}>Learn More</button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default HomePage;

// -------------------------
// Inline Styles (CSS-in-JS)
// -------------------------
const styles = {
  page: {
    margin: 0,
    padding: 0,
    fontFamily: "'Segoe UI', sans-serif",
    color: '#fff',
  },
  navbar: {
    position: 'absolute',
    top: 0,
    width: '100%',
    padding: '20px 40px',
    display: 'flex',
    justifyContent:'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  logo: {
    fontSize: '30px',
    fontWeight: 'bold',
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '20px',
    margin: 0,
    padding: 0,
  },
  navItem: {
    cursor: 'pointer',
    fontWeight: 500,
  },
  heroSection: {
    height: '100vh',
    backgroundImage:
      'url("https://images.unsplash.com/photo-1532619675605-1d9b8a127b94?fit=crop&w=1950&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContent: {
    textAlign: 'center',
    maxWidth: '800px',
    padding: '0 20px',
  },
  heading: {
    fontSize: '3rem',
    marginBottom: '20px',
  },
  subtext: {
    fontSize: '1.1rem',
    marginBottom: '30px',
    color: '#ddd',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  primaryButton: {
    padding: '12px 25px',
    borderRadius: '25px',
    border: 'none',
    backgroundColor: '#5e72e4',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  secondaryButton: {
    padding: '12px 25px',
    borderRadius: '25px',
    border: '2px solid #fff',
    backgroundColor: 'transparent',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

