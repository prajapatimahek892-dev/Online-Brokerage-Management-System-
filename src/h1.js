// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';

// Inline styles (cleaner and more modern look)
const styles = {
  page: {
    fontFamily: 'Segoe UI, sans-serif',
    backgroundColor: '#f0f2f5',
    margin: 0,
    padding: 0,
  },
  header: {
    background: 'linear-gradient(90deg, #003366, #0066cc)',
    color: '#fff',
    padding: '40px 20px',
    textAlign: 'center',
  },
  title: {
    fontSize: '40px',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '18px',
  },
  section: {
    padding: '30px 20px',
    textAlign: 'center',
    backgroundColor: '#ffffff',
    margin: '20px auto',
    width: '90%',
    maxWidth: '900px',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  button: {
    marginTop: '20px',
    padding: '12px 25px',
    fontSize: '16px',
    backgroundColor: '#0066cc',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  featureList: {
    listStyle: 'none',
    padding: 0,
    textAlign: 'left',
    maxWidth: '600px',
    margin: '20px auto',
  },
  featureItem: {
    marginBottom: '10px',
    paddingLeft: '20px',
    position: 'relative',
  },
  featureItemBullet: {
    content: '✓',
    position: 'absolute',
    left: 0,
    color: '#0066cc',
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    fontSize: '20px',
    color: '#000000ff',
    backgroundColor:"#0066cc",
    marginTop: '40px',
    paddingBottom: '20px',
  },
};

// Homepage Component
function HomeBrokerPage() {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>🏠 DwellSyde</h1>
        <p style={styles.subtitle}>Find your dream home or investment property today.</p>
      </header>

      <section style={styles.section}>
        <h2>Welcome to Your Trusted Real Estate Partner</h2>
        <p>
          Whether you're buying, selling, or investing — we guide you every step of the way with expert advice and market insights.
        </p>
        <button style={styles.button}>Browse Listings</button>
      </section>

      <section style={styles.section}>
        <h2>Why Choose Home Broker?</h2>
        <ul style={styles.featureList}>
          <li style={styles.featureItem}>
            <span style={styles.featureItemBullet}>✓</span>
            Experienced and verified brokers
          </li>
          <li style={styles.featureItem}>
            <span style={styles.featureItemBullet}>✓</span>
            Modern tools and market data
          </li>
          <li style={styles.featureItem}>
            <span style={styles.featureItemBullet}>✓</span>
            Easy and secure online process
          </li>
        </ul>
      </section>

      <footer style={styles.footer}>
        &copy; {new Date().getFullYear()} Home Broker. Built for your future.
      </footer>
    </div>
  );
}

export default HomeBrokerPage;