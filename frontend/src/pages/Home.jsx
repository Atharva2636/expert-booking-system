import React from 'react';
import { Link } from 'react-router-dom';
import ExpertList from '../components/ExpertList';

const Home = () => {
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <nav style={{ backgroundColor: '#ffffff', padding: '16px 32px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, color: '#2c3e50', fontSize: '1.5rem', fontWeight: 'bold' }}>ExpertBook</h2>
        <Link to="/my-bookings" style={{ textDecoration: 'none', color: '#3182ce', fontWeight: '600', padding: '8px 16px', borderRadius: '6px', backgroundColor: '#ebf4ff' }}>
          My Bookings
        </Link>
      </nav>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#2d3748', margin: '0 0 8px 0' }}>Find an Expert</h1>
        <p style={{ color: '#718096', fontSize: '1.1rem', margin: '0 0 32px 0' }}>Book real-time sessions with industry professionals.</p>
        <ExpertList />
      </div>
    </div>
  );
};

export default Home;