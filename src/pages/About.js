import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">Est. 2015</span>
          <h1>Our <span className="gold-text">Story</span></h1>
          <p>A decade of celebrating Indian elegance through fashion</p>
        </div>
        <div className="about-hero-deco">
          <img src="/logo.png" alt="Mahek Fashion" />
        </div>
      </div>

      <div className="about-container">
        <section className="about-intro">
          <div className="about-text">
            <h2>Who We <span className="gold-text">Are</span></h2>
            <div className="gold-line" style={{ margin: '20px 0' }}></div>
            <p>Mahek Fashion is Surat's premier destination for authentic Indian ethnic wear. Founded in 2015 with a passion for celebrating India's rich textile heritage, we have grown from a small boutique into one of Gujarat's most loved fashion brands.</p>
            <p>Every piece in our collection is carefully curated — from the finest silk sarees to regal sherwanis and vibrant lehengas — representing the soul of Indian craftsmanship.</p>
            <div className="about-values">
              {['Heritage', 'Quality', 'Trust', 'Style'].map(v => (
                <div key={v} className="value-chip">✦ {v}</div>
              ))}
            </div>
          </div>
          <div className="about-image-grid">
            <img src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=300&q=80" alt="Fashion 1" />
            <img src="https://images.unsplash.com/photo-1594938298603-c8148c4a8b00?w=300&q=80" alt="Fashion 2" />
            <img src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80" alt="Fashion 3" />
          </div>
        </section>

        <section className="timeline-section">
          <h2 className="text-center">Our <span className="gold-text">Journey</span></h2>
          <div className="gold-line" style={{ margin: '20px auto 60px' }}></div>
          <div className="timeline">
            {[
              { year: '2015', event: 'Mahek Fashion founded in Surat with a small boutique' },
              { year: '2017', event: 'Expanded to bridal wear and launched exclusive collections' },
              { year: '2019', event: 'Reached 5000+ happy customers milestone' },
              { year: '2021', event: 'Launched online store and pan-India delivery' },
              { year: '2023', event: 'Opened second store and crossed 10,000 customers' },
              { year: '2025', event: 'Launched exclusive e-commerce platform' },
            ].map((item, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <p>{item.event}</p>
                </div>
              </div>
            ))}
            <div className="timeline-line"></div>
          </div>
        </section>

        <section className="team-section">
          <h2 className="text-center">Meet the <span className="gold-text">Team</span></h2>
          <div className="gold-line" style={{ margin: '20px auto 60px' }}></div>
          <div className="team-grid">
            {[
              { name: 'Mehul Shah', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' },
              { name: 'Pooja Patel', role: 'Head Designer', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80' },
              { name: 'Rahul Mehta', role: 'Operations Lead', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80' },
            ].map((m, i) => (
              <div key={i} className="team-card">
                <div className="team-img-wrap">
                  <img src={m.img} alt={m.name} />
                  <div className="team-overlay"></div>
                </div>
                <div className="team-info">
                  <h3>{m.name}</h3>
                  <span>{m.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
