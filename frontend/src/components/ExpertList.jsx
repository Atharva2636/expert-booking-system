import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ExpertList = () => {
  const [experts, setExperts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const fetchExperts = async () => {
      const query = new URLSearchParams();
      if (search) query.append('search', search);
      if (category) query.append('category', category);
      
      const res = await fetch(`http://localhost:5000/experts?${query.toString()}`);
      const data = await res.json();
      setExperts(data);
    };
    fetchExperts();
  }, [search, category]);

  return (
    <div>
      <div style={{ marginBottom: '32px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder="Search experts by name..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          style={{ flex: 1, minWidth: '250px', padding: '12px 16px', borderRadius: '8px', border: '1px solid #cbd5e0', fontSize: '1rem', outline: 'none' }}
        />
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid #cbd5e0', fontSize: '1rem', backgroundColor: '#fff', cursor: 'pointer', outline: 'none' }}
        >
          <option value="">All Categories</option>
          <option value="Engineering">Engineering</option>
          <option value="Design">Design</option>
          <option value="Product">Product</option>
        </select>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        {experts.map(expert => (
          <div key={expert._id} style={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#2d3748', fontSize: '1.4rem' }}>{expert.name}</h3>
            <span style={{ display: 'inline-block', backgroundColor: '#ebf4ff', color: '#3182ce', padding: '4px 12px', borderRadius: '999px', fontSize: '0.85rem', fontWeight: '600', marginBottom: '16px', alignSelf: 'flex-start' }}>
              {expert.category}
            </span>
            <p style={{ color: '#718096', fontSize: '0.95rem', lineHeight: '1.5', flexGrow: 1, margin: '0 0 24px 0' }}>{expert.bio}</p>
            <Link to={`/expert/${expert._id}`} style={{ textDecoration: 'none', backgroundColor: '#3182ce', color: '#fff', textAlign: 'center', padding: '12px 0', borderRadius: '6px', fontWeight: '600' }}>
              View Availability
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpertList;