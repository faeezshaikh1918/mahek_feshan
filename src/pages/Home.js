import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import './Home.css';

function ProductCard({ p, addToCart }) {
  return (
    <div className="prod-card">
      <div className="prod-img-wrap">
        <img src={p.img} alt={p.name} loading="lazy" />
        {p.tag && <span className={`prod-tag tag-${p.tag}`}>{p.tag}</span>}
        <div className="prod-overlay">
          <button className="quick-add" onClick={() => addToCart(p)}>Add to Cart</button>
          <Link to="/products" className="quick-view">View All</Link>
        </div>
      </div>
      <div className="prod-info">
        <span className="prod-cat">{p.category}</span>
        <h3>{p.name}</h3>
        <div className="prod-bottom">
          <span className="prod-price">₹{p.price.toLocaleString()}</span>
          <button className="cart-btn" onClick={() => addToCart(p)}>🛒</button>
        </div>
      </div>
    </div>
  );
}

function Home({ addToCart }) {
  const heroRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg">
          <div className="hero-particles">
            {[...Array(20)].map((_, i) => <div key={i} className="particle" style={{ '--delay': `${i * 0.3}s`, '--x': `${Math.random()*100}%`, '--size': `${2 + Math.random()*4}px` }}></div>)}
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-badge reveal">✦ Premium Fashion House ✦</div>
          <h1 className="hero-title reveal">
            <span>MAHEK</span>
            <span className="hero-subtitle">FASHION</span>
          </h1>
          <p className="hero-desc reveal">Where Tradition Meets Elegance — Curated Indian Ethnic Wear for Every Celebration</p>
          <div className="hero-btns reveal">
            <Link to="/products" className="btn-primary">Explore Collection</Link>
            <Link to="/about" className="btn-secondary">Our Story</Link>
          </div>
          <div className="hero-stats reveal">
            <div className="stat"><span>500+</span><p>Products</p></div>
            <div className="stat-divider"></div>
            <div className="stat"><span>10K+</span><p>Happy Customers</p></div>
            <div className="stat-divider"></div>
            <div className="stat"><span>5★</span><p>Rating</p></div>
          </div>
        </div>
        <div className="hero-img-side reveal">
          <img src="/logo.png" alt="Mahek Fashion" className="hero-logo-float" />
        </div>
        <div className="hero-scroll-hint">
          <span></span>
          <p>Scroll Down</p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section">
        <div className="section-header reveal">
          <span className="section-tag">Shop By</span>
          <h2>Categories</h2>
          <div className="gold-line"></div>
        </div>
        <div className="cat-grid">
          {[
            { name: 'Men', icon: '👔', img: 'https://images.unsplash.com/photo-1594938298603-c8148c4a8b00?w=600&q=80' },
            { name: 'Women', icon: '👗', img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80' },
            { name: 'Kids', icon: '🧒', img: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80' },
          ].map((cat, i) => (
            <Link to={`/products?cat=${cat.name}`} key={i} className="cat-card reveal" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="cat-img-wrap">
                <img src={cat.img} alt={cat.name} />
                <div className="cat-overlay"></div>
              </div>
              <div className="cat-content">
                <span className="cat-icon">{cat.icon}</span>
                <h3>{cat.name}'s Wear</h3>
                <span className="cat-arrow">Shop Now →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured-section">
        <div className="section-header reveal">
          <span className="section-tag">Handpicked</span>
          <h2>Featured Collection</h2>
          <div className="gold-line"></div>
        </div>
        <div className="products-grid">
          {products.slice(0, 8).map((p, i) => (
            <div key={p.id} className="reveal" style={{ animationDelay: `${i * 0.1}s` }}>
              <ProductCard p={p} addToCart={addToCart} />
            </div>
          ))}
        </div>
        <div className="view-all-wrap reveal">
          <Link to="/products" className="btn-primary">View All Products</Link>
        </div>
      </section>

      {/* BANNER */}
      <section className="promo-banner reveal">
        <div className="promo-content">
          <span className="promo-tag">Limited Offer</span>
          <h2>Get Flat <span className="gold-text">20% OFF</span> on First Order</h2>
          <p>Use code: <strong>MAHEK20</strong> at checkout</p>
          <Link to="/products" className="btn-primary">Shop Now</Link>
        </div>
      </section>

      {/* WHY US */}
      <section className="why-section">
        <div className="section-header reveal">
          <span className="section-tag">Why Choose</span>
          <h2>Mahek Fashion</h2>
          <div className="gold-line"></div>
        </div>
        <div className="why-grid">
          {[
            { icon: '🌟', title: 'Premium Quality', desc: 'Handpicked fabrics and meticulous craftsmanship in every piece' },
            { icon: '🚚', title: 'Fast Delivery', desc: 'Pan-India delivery within 3-5 business days' },
            { icon: '💎', title: 'Exclusive Designs', desc: 'Unique collections not available anywhere else' },
            { icon: '🔄', title: 'Easy Returns', desc: '7-day hassle-free return and exchange policy' },
          ].map((item, i) => (
            <div key={i} className="why-card reveal" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="/logo.png" alt="Mahek Fashion" />
            <p>Celebrating Indian heritage through<br />contemporary ethnic fashion</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/about">About</Link>
            <Link to="/login">Login</Link>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p>📍 Surat, Gujarat, India</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ info@mahekfashion.com</p>
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#!">Instagram</a>
              <a href="#!">Facebook</a>
              <a href="#!">WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Mahek Fashion. All rights reserved. | Made with ❤️ in Surat</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
