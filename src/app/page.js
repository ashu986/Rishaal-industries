'use client';

import { useState, useEffect } from 'react';

export default function HomePage() {
  const [isVerified, setIsVerified] = useState(true); // Default true taaki SEO crawlers ko block na kare
  const [underAgeMsg, setUnderAgeMsg] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Check karein ki user ne is session mein pehle age verify ki hai ya nahi
  useEffect(() => {
    const verified = sessionStorage.getItem('rishaal_age_verified');
    if (!verified) {
      setIsVerified(false);
    }
  }, []);

  const handleVerifyAge = () => {
    sessionStorage.setItem('rishaal_age_verified', 'true');
    setIsVerified(true);
  };

  const categories = [
    {
      title: 'Whisky',
      description:
        'Explore a selection of whisky products with distinctive blends and characterful profiles.',
      image:
        'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=800&q=80',
      alt: 'Amber whisky poured into a crystal glass beside oak barrel',
    },
    {
      title: 'Rum',
      description:
        'Discover rum expressions that bring variety to the portfolio, including dark and white rum options where available.',
      image:
        'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
      alt: 'Rich dark rum served in a classic rocks glass',
    },
    {
      title: 'Gin',
      description:
        'Find our gin offering, featuring a distinctive spirit profile and botanical-inspired character.',
      image:
        'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=800&q=80',
      alt: 'Clear botanical gin garnished with fresh herbs and citrus',
    },
    {
      title: 'Liqueurs',
      description:
        'Explore flavour-led liqueur products developed for a varied spirits portfolio.',
      image:
        'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=800&q=80',
      alt: 'Craft liqueur presentation in an elegant glass bottle',
    },
  ];

  // Unverified claims aur random sizes hata kar safe trade-ready descriptions lagaye gaye hain
  const signatureProducts = [
    {
      name: 'Signature Reserve Whisky',
      category: 'Whisky • Portfolio Showcase',
      specs: 'Multiple Pack Formats | Specifications Available on Trade Request',
      image:
        'https://images.unsplash.com/photo-1582819509237-d5b75f20ff7a?auto=format&fit=crop&w=800&q=80',
      alt: 'Amber whisky bottle presentation for Rishaal Industries portfolio',
    },
    {
      name: 'Signature Dark & White Rum',
      category: 'Rum • Portfolio Showcase',
      specs: 'Domestic & Export Trade Packaging | Details on Request',
      image:
        'https://images.unsplash.com/photo-1614313511387-1436a4480ebb?auto=format&fit=crop&w=800&q=80',
      alt: 'Dark rum bottle presentation for Rishaal Industries portfolio',
    },
    {
      name: 'Signature Botanical Gin',
      category: 'Gin • Portfolio Showcase',
      specs: 'Crafted Spirit Profile | Commercial Specifications on Request',
      image:
        'https://images.unsplash.com/photo-1608885898957-a559228e8749?auto=format&fit=crop&w=800&q=80',
      alt: 'Botanical gin bottle presentation for Rishaal Industries portfolio',
    },
  ];

  const whyChoosePoints = [
    {
      title: 'Quality Focus',
      desc: 'Attention to product quality and consistency throughout relevant processes.',
    },
    {
      title: 'Diverse Portfolio',
      desc: 'Multiple spirit categories to support different business and market requirements.',
    },
    {
      title: 'Manufacturing Approach',
      desc: 'A focus on structured processes and operational standards.',
    },
    {
      title: 'Partner Support',
      desc: 'Communication and coordination for distributors, importers and trade enquiries.',
    },
    {
      title: 'Market Awareness',
      desc: 'Consideration of product, documentation and regulatory requirements across markets.',
    },
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <>
      {!isVerified && (
        <div className="age-gate-backdrop" role="dialog" aria-modal="true">
          <div className="age-gate-box">
            <span className="eyebrow-label">Rishaal Industries</span>
            <h2 className="h3 mb-3">Welcome to Rishaal Industries</h2>
            <p className="text-secondary small mb-4">
              Please confirm that you are of legal drinking age in your country or
              state of residence to enter this website.
            </p>
            {underAgeMsg ? (
              <p className="text-danger small mb-0">
                Access is restricted to individuals of legal drinking age. Please
                enjoy responsibly.
              </p>
            ) : (
              <div className="d-flex gap-3 justify-content-center">
                <button
                  onClick={handleVerifyAge}
                  className="btn btn-brand"
                >
                  Yes, I am of Legal Age
                </button>
                <button
                  onClick={() => setUnderAgeMsg(true)}
                  className="btn btn-outline-luxury"
                >
                  Exit
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <header className="sticky-top luxury-navbar">
        <nav className="navbar navbar-expand-lg navbar-dark py-3">
          <div className="container">
            <a className="navbar-brand d-flex align-items-center gap-2" href="#home">
              <span
                style={{
                  display: 'inline-block',
                  width: '14px',
                  height: '28px',
                  backgroundColor: '#9e1b24',
                  borderRadius: '2px',
                }}
              />
              <span className="font-serif fw-bold fs-4 tracking-wide text-white">
                RISHAAL <span className="text-brand-red">INDUSTRIES</span>
              </span>
            </a>

            <button
              className="navbar-toggler border-0"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className={`collapse navbar-collapse ${
                mobileMenuOpen ? 'show' : ''
              }`}
            >
              <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3 mt-3 mt-lg-0">
                <li className="nav-item">
                  <a
                    className="nav-link text-light"
                    href="#about"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    About Us
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link text-light"
                    href="#categories"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Portfolio
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link text-light"
                    href="#manufacturing"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Manufacturing
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link text-light"
                    href="#export"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Export &amp; Distribution
                  </a>
                </li>
                <li className="nav-item ms-lg-2">
                  <a
                    className="btn btn-brand btn-sm px-3 py-2"
                    href="#enquiry"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Business Enquiry
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="container py-5">
            <div className="row">
              <div className="col-lg-7">
                <span className="eyebrow-label">
                  Premium Spirits • Manufacturing • Global Trade
                </span>
                <h1 className="display-3 fw-bold mb-4 text-white">
                  Crafting Spirits. Building Global Partnerships.
                </h1>
                <p className="lead text-light opacity-75 mb-5">
                  Rishaal Industries brings you a diverse portfolio of whisky, rum,
                  gin, and liqueurs, backed by quality-focused manufacturing and
                  reliable distribution solutions.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <a href="#categories" className="btn btn-brand">
                    Explore Our Portfolio
                  </a>
                  <a href="#enquiry" className="btn btn-outline-luxury">
                    Become a Partner
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-padding">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <span className="eyebrow-label">02 | About Rishaal Industries</span>
                <h2 className="display-6 fw-semibold mb-4">
                  A Focus on Quality, Product Diversity and Long-Term Relationships
                </h2>
                <p className="text-secondary mb-3">
                  Rishaal Industries is an Indian spirits business focused on its
                  product portfolio and relationships across the beverage industry.
                  Our approach brings together attention to product quality,
                  considered manufacturing practices and an understanding of the
                  requirements of business partners.
                </p>
                <p className="text-secondary mb-4">
                  From portfolio development to packaging and distribution
                  coordination, we aim to support a dependable experience for
                  distributors, importers and trade customers. We believe that clear
                  communication, consistency and responsible business practices are
                  essential to building lasting partnerships.
                </p>
                <a href="#manufacturing" className="btn btn-outline-luxury">
                  Discover Our Story
                </a>
              </div>
              <div className="col-lg-6">
                <div className="position-relative border border-secondary border-opacity-25 p-2">
                  <img
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80"
                    alt="Copper pot stills inside a modern spirits distillery"
                    className="img-fluid w-100"
                    loading="lazy"
                    style={{ maxHeight: '460px', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="categories" className="section-padding bg-darker border-top border-bottom border-secondary border-opacity-10">
          <div className="container">
            <div className="row justify-content-between align-items-end mb-5">
              <div className="col-lg-8">
                <span className="eyebrow-label">03 | Explore Our Spirits Categories</span>
                <h2 className="display-6 fw-semibold mb-3">
                  Discover a Diverse Portfolio of Whisky, Rum, Gin and Liqueurs
                </h2>
                <p className="text-secondary mb-0">
                  Explore our spirits categories and discover a portfolio created to
                  serve a range of product preferences and market requirements. Each
                  category has its own character, product identity and place within
                  our wider collection.
                </p>
              </div>
              <div className="col-lg-auto mt-3 mt-lg-0">
                <a href="#collections" className="btn btn-brand">
                  Explore All Categories
                </a>
              </div>
            </div>

            <div className="row g-4">
              {categories.map((cat) => (
                <div className="col-md-6 col-lg-3" key={cat.title}>
                  <article className="luxury-card d-flex flex-column">
                    <div className="card-img-zoom">
                      <img
                        src={cat.image}
                        alt={cat.alt}
                        loading="lazy"
                        style={{ height: '240px', width: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div className="p-4 d-flex flex-column flex-grow-1">
                      <h3 className="h4 mb-2 text-white">{cat.title}</h3>
                      <p className="text-secondary small mb-4 flex-grow-1">
                        {cat.description}
                      </p>
                      <a
                        href="#enquiry"
                        className="text-gold text-decoration-none small fw-semibold text-uppercase"
                      >
                        Enquire Category →
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="collections" className="section-padding">
          <div className="container">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '760px' }}>
              <span className="eyebrow-label">04 | Discover Our Signature Collections</span>
              <h2 className="display-6 fw-semibold mb-3">
                Distinctive Brands Across Our Spirits Portfolio
              </h2>
              <p className="text-secondary">
                Our signature collections bring together individual brands across
                multiple spirits categories. Each product has its own identity,
                presentation and product details, giving trade partners a clearer
                view of the range available through Rishaal Industries.
              </p>
            </div>

            <div className="row g-4 mb-5">
              {signatureProducts.map((item) => (
                <div className="col-md-4" key={item.name}>
                  <article className="luxury-card">
                    <div className="card-img-zoom">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        style={{ height: '320px', width: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div className="p-4">
                      <span className="small text-brand-red fw-semibold text-uppercase d-block mb-1">
                        {item.category}
                      </span>
                      <h3 className="h4 text-white mb-2">{item.name}</h3>
                      <p className="text-secondary small mb-3">{item.specs}</p>
                      <a
                        href="#enquiry"
                        className="btn btn-outline-luxury btn-sm w-100"
                      >
                        Request Product Specifications
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-secondary small mb-3">
                For current product availability, market suitability and commercial
                details, please contact our team.
              </p>
              <a href="#enquiry" className="btn btn-brand">
                View Our Collections
              </a>
            </div>
          </div>
        </section>

        <section className="section-padding bg-darker border-top border-secondary border-opacity-10">
          <div className="container">
            <div className="row mb-5">
              <div className="col-lg-8">
                <span className="eyebrow-label">05 | Why Choose Rishaal Industries?</span>
                <h2 className="display-6 fw-semibold mb-3">
                  A Business Approach Built Around Quality and Partnership
                </h2>
                <p className="text-secondary mb-0">
                  Choosing the right spirits supplier is an important decision for
                  distributors and importers. Rishaal Industries aims to build
                  professional relationships through product range, clear
                  communication and a focus on dependable business coordination.
                </p>
              </div>
            </div>

            <div className="row g-4">
              {whyChoosePoints.map((point, idx) => (
                <div className="col-md-6 col-lg-4" key={point.title}>
                  <div className="luxury-card p-4">
                    <span className="text-brand-red font-serif fs-4 fw-bold d-block mb-2">
                      0{idx + 1}
                    </span>
                    <h3 className="h5 text-white mb-2">{point.title}</h3>
                    <p className="text-secondary small mb-0">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="manufacturing" className="section-padding">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 order-2 order-lg-1">
                <img
                  src="https://images.unsplash.com/photo-1584225064785-c62a8b43d148?auto=format&fit=crop&w=1000&q=80"
                  alt="Precision bottling and quality inspection line for spirits"
                  className="img-fluid w-100 border border-secondary border-opacity-25"
                  loading="lazy"
                  style={{ maxHeight: '440px', objectFit: 'cover' }}
                />
              </div>
              <div className="col-lg-6 order-1 order-lg-2">
                <span className="eyebrow-label">06 | Our Manufacturing Excellence</span>
                <h2 className="display-6 fw-semibold mb-4">
                  A Consistent Approach to Production and Quality
                </h2>
                <p className="text-secondary mb-3">
                  Product integrity depends on attention at every stage. Rishaal
                  Industries places importance on manufacturing practices, process
                  control, packaging considerations and quality checks relevant to
                  its operations.
                </p>
                <p className="text-secondary mb-4">
                  Our focus is to support consistency across the product range while
                  working in line with applicable standards and requirements. For
                  specific information about facilities, processes, certifications or
                  quality systems, please contact our team.
                </p>
                <a href="#enquiry" className="btn btn-brand">
                  Learn About Our Capabilities
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="export" className="section-padding bg-darker border-top border-bottom border-secondary border-opacity-10">
          <div className="container">
            <div className="row justify-content-center text-center">
              <div className="col-lg-8">
                <span className="eyebrow-label">07 | Export &amp; Distribution</span>
                <h2 className="display-6 fw-semibold mb-4">
                  Building Connections with Importers and Distribution Partners
                </h2>
                <p className="text-secondary mb-3">
                  Rishaal Industries welcomes enquiries from businesses interested in
                  spirits sourcing, import and distribution opportunities. We aim to
                  develop long-term relationships by understanding partner
                  requirements and coordinating on product information, commercial
                  discussions and applicable market considerations.
                </p>
                <p className="text-secondary mb-4">
                  Export and distribution arrangements depend on product
                  availability, destination-market regulations, licensing and other
                  applicable requirements. Contact our team to discuss your market
                  and potential areas of collaboration.
                </p>
                <a href="#enquiry" className="btn btn-brand">
                  Discuss a Distribution Partnership
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="enquiry" className="section-padding">
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-5">
                <span className="eyebrow-label">08 | Business Enquiry</span>
                <h2 className="display-6 fw-semibold mb-3">
                  Let&apos;s Explore a Business Opportunity
                </h2>
                <p className="text-secondary mb-4">
                  Are you a distributor, importer or trade professional looking to
                  learn more about our spirits portfolio? Get in touch with Rishaal
                  Industries to discuss product categories, available specifications
                  and potential business opportunities.
                </p>
                <p className="text-secondary small">
                  Share a few details about your organisation and enquiry. Our team
                  can review your requirements and respond with the relevant
                  information.
                </p>
              </div>

              <div className="col-lg-7">
                <div className="luxury-card p-4 p-md-5">
                  {formSubmitted ? (
                    <div className="text-center py-4">
                      <h3 className="h4 text-gold mb-2">
                        Thank You for Your Enquiry
                      </h3>
                      <p className="text-secondary mb-3">
                        We have received your business details. Our trade and
                        export team will review your requirements and get back to
                        you shortly.
                      </p>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="btn btn-outline-luxury btn-sm"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit}>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label small text-secondary">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            className="form-control luxury-input"
                            placeholder="Enter your full name"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label small text-secondary">
                            Company Name *
                          </label>
                          <input
                            type="text"
                            required
                            className="form-control luxury-input"
                            placeholder="Organisation / Trade name"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label small text-secondary">
                            Business Email *
                          </label>
                          <input
                            type="email"
                            required
                            className="form-control luxury-input"
                            placeholder="name@company.com"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label small text-secondary">
                            Country / Market *
                          </label>
                          <input
                            type="text"
                            required
                            className="form-control luxury-input"
                            placeholder="e.g., India, UAE, UK, Singapore"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label small text-secondary">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            className="form-control luxury-input"
                            placeholder="+91 00000 00000"
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label small text-secondary">
                            Enquiry Type *
                          </label>
                          <select required className="form-select luxury-input">
                            <option value="">Select enquiry type</option>
                            <option value="distribution">
                              Domestic Distribution
                            </option>
                            <option value="export">
                              International Export / Import
                            </option>
                            <option value="portfolio">
                              Product Portfolio &amp; Specifications
                            </option>
                            <option value="manufacturing">
                              Manufacturing &amp; Trade Partnership
                            </option>
                          </select>
                        </div>
                        <div className="col-12">
                          <label className="form-label small text-secondary">
                            Message *
                          </label>
                          <textarea
                            rows="4"
                            required
                            className="form-control luxury-input"
                            placeholder="Share details about your market, target categories, or requirements..."
                          ></textarea>
                        </div>
                        <div className="col-12 mt-4">
                          <button type="submit" className="btn btn-brand w-100">
                            Submit Business Enquiry
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-darker pt-5 pb-4 border-top border-secondary border-opacity-25">
        <div className="container">
          <div className="row g-4 pb-4">
            <div className="col-lg-4">
              <span className="font-serif fw-bold fs-4 text-white d-block mb-2">
                RISHAAL <span className="text-brand-red">INDUSTRIES</span>
              </span>
              <p className="text-secondary small mb-3">
                Rishaal Industries — Spirits Portfolio, Manufacturing and Business
                Partnerships. Bringing together a portfolio of spirits and a focus
                on quality, business relationships and distribution opportunities.
              </p>
              <p className="text-gold small fw-semibold mb-0">
                Please Drink Responsibly • For Legal Drinking Age Audience Only
              </p>
            </div>

            <div className="col-6 col-lg-2">
              <h3 className="h6 text-white text-uppercase mb-3">Quick Links</h3>
              <ul className="list-unstyled small d-flex flex-column gap-2">
                <li><a href="#home" className="text-secondary text-decoration-none">Home</a></li>
                <li><a href="#about" className="text-secondary text-decoration-none">About Us</a></li>
                <li><a href="#categories" className="text-secondary text-decoration-none">Our Portfolio</a></li>
                <li><a href="#manufacturing" className="text-secondary text-decoration-none">Manufacturing</a></li>
                <li><a href="#export" className="text-secondary text-decoration-none">Export &amp; Distribution</a></li>
                <li><a href="#enquiry" className="text-secondary text-decoration-none">Contact Us</a></li>
              </ul>
            </div>

            <div className="col-6 col-lg-2">
              <h3 className="h6 text-white text-uppercase mb-3">Categories</h3>
              <ul className="list-unstyled small d-flex flex-column gap-2">
                <li><a href="#categories" className="text-secondary text-decoration-none">Whisky</a></li>
                <li><a href="#categories" className="text-secondary text-decoration-none">Rum</a></li>
                <li><a href="#categories" className="text-secondary text-decoration-none">Gin</a></li>
                <li><a href="#categories" className="text-secondary text-decoration-none">Liqueurs</a></li>
              </ul>
            </div>

            <div className="col-lg-4">
              <h3 className="h6 text-white text-uppercase mb-3">Corporate Contact</h3>
              <p className="text-secondary small mb-2">
                <strong>Address:</strong> Registered Corporate Office, India (Details Available on Request)
              </p>
              <p className="text-secondary small mb-2">
                <strong>Phone:</strong> Available via Official Trade Enquiry
              </p>
              <p className="text-secondary small mb-0">
                <strong>Email:</strong> Connect via Business Enquiry Form
              </p>
            </div>
          </div>

          <div className="border-top border-secondary border-opacity-10 pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small text-secondary">
            <span>© {new Date().getFullYear()} Rishaal Industries. All rights reserved.</span>
            <div className="d-flex gap-3">
              <a href="#home" className="text-secondary text-decoration-none">Privacy Policy</a>
              <a href="#home" className="text-secondary text-decoration-none">Terms &amp; Conditions</a>
              <a href="#home" className="text-secondary text-decoration-none">Disclaimer</a>
              <a href="#home" className="text-secondary text-decoration-none">Responsible Drinking</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
