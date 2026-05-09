import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { products } from '../data/products';
import './Products.css';

export default function Products({ addToCart }) {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initCat = params.get('cat') || 'All';

  const [category, setCategory] = useState(initCat);
  const [sort, setSort] = useState('default');
  const [search, setSearch] = useState('');
  const [added, setAdded] = useState(null);
  const [priceRange, setPriceRange] = useState(9999);

  useEffect(() => {
    const c = new URLSearchParams(location.search).get('cat') || 'All';
    setCategory(c);
  }, [location.search]);

  const categories = ['All', 'Men', 'Women', 'Kids'];

  let filtered = products.filter(p => {
    const matchCat = category === 'All' || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchPrice = p.price <= priceRange;
    return matchCat && matchSearch && matchPrice;
  });

  if (sort === 'low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === 'high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === 'name') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  const handleAdd = (p) => {
    addToCart(p);
    setAdded(p.id);
    setTimeout(() => setAdded(null), 1500);
  };

  return (
    <div className="products-page">
      <div className="products-hero">
        <h1>Our <span className="gold-text">Collection</span></h1>
        <p>Discover premium Indian ethnic wear for every occasion</p>
      </div>

      <div className="products-layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-block">
            <h3>Search</h3>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <span>🔍</span>
            </div>
          </div>

          <div className="sidebar-block">
            <h3>Category</h3>
            <div className="cat-filters">
              {categories.map(c => (
                <button
                  key={c}
                  className={`cat-filter-btn ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  <span className="cat-dot"></span>
                  {c}
                  <span className="cat-count">({products.filter(p => c === 'All' || p.category === c).length})</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-block">
            <h3>Price Range</h3>
            <div className="price-range">
              <div className="price-labels">
                <span>₹0</span>
                <span className="gold-text">₹{priceRange.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={500}
                max={9999}
                value={priceRange}
                onChange={e => setPriceRange(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="sidebar-block">
            <h3>Sort By</h3>
            <div className="sort-options">
              {[
                { val: 'default', label: 'Default' },
                { val: 'low', label: 'Price: Low → High' },
                { val: 'high', label: 'Price: High → Low' },
                { val: 'name', label: 'Name A-Z' },
              ].map(s => (
                <button
                  key={s.val}
                  className={`sort-btn ${sort === s.val ? 'active' : ''}`}
                  onClick={() => setSort(s.val)}
                >{s.label}</button>
              ))}
            </div>
          </div>

          <button className="reset-btn" onClick={() => { setCategory('All'); setSort('default'); setSearch(''); setPriceRange(9999); }}>
            Reset Filters
          </button>
        </aside>

        {/* PRODUCT LIST */}
        <div className="products-main">
          <div className="results-bar">
            <span>{filtered.length} products found</span>
            <span className="filter-applied">{category !== 'All' ? `Category: ${category}` : ''}</span>
          </div>

          {filtered.length === 0 ? (
            <div className="no-results">
              <span>🔍</span>
              <h3>No products found</h3>
              <p>Try adjusting your filters</p>
            </div>
          ) : (
            <div className="prod-grid">
              {filtered.map((p, i) => (
                <div key={p.id} className="p-card" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="p-img-wrap">
                    <img src={p.img} alt={p.name} loading="lazy" />
                    {p.tag && <span className={`p-tag tag-${p.tag}`}>{p.tag}</span>}
                    <div className="p-overlay">
                      <button
                        className={`add-btn ${added === p.id ? 'added' : ''}`}
                        onClick={() => handleAdd(p)}
                      >
                        {added === p.id ? '✓ Added!' : '+ Add to Cart'}
                      </button>
                    </div>
                  </div>
                  <div className="p-info">
                    <span className="p-cat">{p.category}</span>
                    <h3>{p.name}</h3>
                    <p className="p-desc">{p.desc}</p>
                    <div className="p-footer">
                      <span className="p-price">₹{p.price.toLocaleString()}</span>
                      <button
                        className={`p-cart ${added === p.id ? 'p-cart-added' : ''}`}
                        onClick={() => handleAdd(p)}
                      >
                        {added === p.id ? '✓' : '🛒'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
