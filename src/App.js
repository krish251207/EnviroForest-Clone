import React, { useEffect, useState } from 'react';
import './App.css';

// SVG Icons (Placeholders for Logos/Icons)
const Logo = () => (
  <div className="logo">
    <span className="logo-icon">🌲</span>
    <span className="logo-text">Enviro Forest</span>
  </div>
);

const MenuIcon = ({ isOpen, onClick }) => (
  <div className={`menu-icon ${isOpen ? 'open' : ''}`} onClick={onClick}>
    <div className="bar"></div>
    <div className="bar"></div>
    <div className="bar"></div>
  </div>
);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle Scroll for Header Styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for Scroll Animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const hiddenElements = document.querySelectorAll('.animate-on-scroll');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => hiddenElements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div className="App">
      {/* HEADER */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <Logo />
          <nav className={`nav ${isMenuOpen ? 'mobile-open' : ''}`}>
            <ul>
              <li><a href="#soil">Soil & Hydrology Technologies</a></li>
              <li><a href="#atmosphere">Atmosphere & Emissions</a></li>
              <li><a href="#integrated">Integrated Monitoring</a></li>
              <li><a href="#contact" className="btn-nav">Contact Us</a></li>
            </ul>
          </nav>
          <MenuIcon isOpen={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)} />
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content animate-on-scroll fade-up">
          <h1>Leading Experts in Sustainable Land Development & Reforestation</h1>
          <p>
            Enviro Forest delivers eco-friendly land solutions, forest restoration services, and environmental planning to support biodiversity and climate resilience.  
          </p>
          <button className="btn-primary">Start Your Green Journey Today</button>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section about">
        <div className="container">
          <div className="section-header animate-on-scroll fade-up">
            <h2>Sustainability at a Glance</h2>
            <div className="divider"></div>
          </div>
          <div className="about-content animate-on-scroll fade-up">
            <p>
              At Enviro Forest, headquartered at <strong>701 Fifth Avenue, Seattle, WA, 98104, USA</strong>, we specialize in delivering innovative environmental testing technologies tailored for the forestry sector. Our mission is to empower businesses with scalable, intelligent solutions that promote sustainable forest management. Backed by advanced research, stringent quality assurance, and a dedicated customer support framework, we provide reliable tools that enhance operational efficiency and decision-making in forest ecosystems.
            </p>
            <p>
              With a strong and expanding B2B presence across North America, Enviro Forest leads in product reliability, smart integration, and technological innovation. From soil health to atmospheric data, our comprehensive solutions are designed to help environmental professionals, researchers, and businesses monitor, analyze, and respond to real-time forest conditions with precision and ease.
            </p>
            <button className="btn-secondary">Let's Connect</button>
          </div>
        </div>
      </section>


      {/* CORE TESTING SYSTEMS */}
      <section className="section core-systems">
        <div className="container">
          <div className="section-header animate-on-scroll fade-up">
            <h2>Our Core Testing Systems</h2>
            <div className="divider"></div>
          </div>
          
          <div className="systems-grid">
            {/* Card 1 */}
            <div className="system-card animate-on-scroll slide-in-left">
              <span className="card-number">01</span>
              <h3>Soil & Hydrology Assessment</h3>
              <p>
                We offer smart testing systems that monitor moisture content, nutrient levels, and hydrological flow in forest soils. These tools enable environmental teams to understand soil dynamics and predict changes affecting vegetation health and biodiversity.
              </p>
              <a href="#learn" className="link-arrow">Explore Our Impact &rarr;</a>
            </div>

            {/* Card 2 */}
            <div className="system-card animate-on-scroll slide-in-bottom">
              <span className="card-number">02</span>
              <h3>Forest Atmosphere & Emissions Monitoring Technologies</h3>
              <p>
                Enviro Forest provides advanced solutions to track atmospheric conditions and greenhouse gas emissions within forest regions. These technologies support compliance with environmental standards and contribute to broader climate change studies.
              </p>
              <a href="#learn" className="link-arrow">Explore Our Impact &rarr;</a>
            </div>

            {/* Card 3 */}
            <div className="system-card animate-on-scroll slide-in-right">
              <span className="card-number">03</span>
              <h3>Integrated Forest Monitoring & Decision Support Systems</h3>
              <p>
                Our integrated systems combine data streams from multiple sources into a centralized dashboard, enabling forest managers to make data-driven decisions. With real-time alerts and customizable analytics, these systems help optimize forest resource management.
              </p>
              <a href="#learn" className="link-arrow">Explore Our Impact &rarr;</a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="section services-list-section">
        <div className="container">
          <div className="section-header animate-on-scroll fade-up">
            <h2>Our Environmental Services Include</h2>
            <div className="divider"></div>
          </div>
          <div className="services-grid-simple">
            {[
              { title: "Afforestation & Reforestation Projects", desc: "We design and implement large-scale tree planting initiatives to restore degraded land, improve biodiversity, and combat climate change through carbon sequestration." },
              { title: "Eco-Maintenance & Monitoring", desc: "Ongoing care and ecological monitoring ensure long-term health of restored environments, with data-driven insights to track vegetation growth, soil quality, and ecosystem recovery." },
              { title: "Sustainable Land Use & Site Planning", desc: "We provide expert land assessment and ecological planning to help developers, communities, and governments build responsibly while preserving natural resources." },
              { title: "Carbon Footprint Offset Programs", desc: "Our certified offset programs allow businesses to neutralize emissions through verified carbon sequestration projects like reforestation and habitat restoration." },
              { title: "Environmental Impact Reports & Compliance", desc: "We deliver detailed environmental assessments aligned with regulatory standards, helping you navigate compliance, minimize risks, and operate sustainably." }
            ].map((service, index) => (
              <div key={index} className="service-item animate-on-scroll fade-up" style={{ transitionDelay: `${index * 100}ms` }}>
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="cta-overlay"></div>
        <div className="container cta-content animate-on-scroll zoom-in">
          <h2>Interested in learning how our forestry testing solutions can support your mission?</h2>
          <p>Visit our Contact Us page for more information, expert advice, or tailored support. Let Enviro Forest help you achieve smarter, greener forest management.</p>
          <button className="btn-primary">Connect Now</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <Logo />
              <p>These technologies evaluate forest soil characteristics and water dynamics essential for ecological balance and sustainable forest management.</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Careers</li>
                <li>Get In Touch</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li>Forest Soil & Hydrology Assessment</li>
                <li>Forest Atmosphere & Emissions Monitoring</li>
                <li>Forest Monitoring & Decision Support Systems</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>We Are Located</h4>
              <p>701 Fifth Avenue, Seattle, WA, 98104, USA</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>Copyright | Enviro Forest | All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
