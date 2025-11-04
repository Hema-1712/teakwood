import React, { useEffect } from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  // ✅ Define your blog posts properly
  const posts = [
    {
      id: 1,
      title: '5 Essential Power Tools Every Homeowner Should Have',
      excerpt:
        'Whether you’re fixing furniture or building a deck, these power tools make every home project easier and faster.',
      date: 'Oct 15, 2025',
      link: '#',
    },
    {
      id: 2,
      title: 'How to Choose the Right Drill for Your DIY Projects',
      excerpt:
        'From cordless convenience to torque power, here’s what to consider when picking the perfect drill.',
      date: 'Oct 10, 2025',
      link: '#',
    },
    {
      id: 3,
      title: 'Top 7 Safety Tips When Using Power Tools',
      excerpt:
        'Stay safe and productive with these essential safety practices every DIYer and professional should know.',
      date: 'Sep 28, 2025',
      link: '#',
    },
  ];
const services = [
    {
      id: 1,
      title: 'Tool Rental & Maintenance',
      text: 'Rent professional-grade tools for short-term use. We also offer repair and maintenance for all your equipment.',
      icon: 'bi-tools',
      delay: 0,
    },
    {
      id: 2,
      title: 'Custom Cutting & Fabrication',
      text: 'Need precise cuts or custom hardware parts? Our experts can cut wood, metal, and pipes to your exact measurements.',
      icon: 'bi-gear-fill',
      delay: 100,
    },
    {
      id: 3,
      title: 'Home Improvement Consultation',
      text: 'Our experienced staff can guide you with the right materials and tools for your renovation or DIY projects.',
      icon: 'bi-house-door-fill',
      delay: 200,
    },
    {
      id: 4,
      title: 'Bulk & Industrial Supply',
      text: 'We supply tools and materials in bulk to builders, contractors, and industries at competitive wholesale prices.',
      icon: 'bi-truck',
      delay: 300,
    },
    {
      id: 5,
      title: 'After-Sales Support',
      text: 'We stand by our products with warranty support, troubleshooting, and expert advice — even after your purchase.',
      icon: 'bi-headset',
      delay: 400,
    },
    {
      id: 6,
      title: 'Delivery & Installation',
      text: 'Get your orders delivered fast and safely. Our team can also assist with on-site assembly or tool setup.',
      icon: 'bi-box-seam',
      delay: 500,
    },
  ];
  return (
    <>
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'brown' }}
        data-aos="fade-right"
      >
        <div className="container-fluid">
          <Link
            className="navbar-brand text-white fw-bold d-flex align-items-center"
            to="/"
          >
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: '45px', height: '45px', borderRadius: '8px' }}
            />
            TEAKWOOD
          </Link>

          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="mainNavbar"
          >
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-white">
                  Home
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/shop" className="nav-link text-white">
                  Our Product
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/about" className="nav-link text-white">
                  About Us
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/contact" className="nav-link text-white">
                  Get in Touch
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/blog" className="nav-link text-white">
                  Blog
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/sup" className="nav-link text-white">
                  Help & Support
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/signin" className="nav-link text-white">
                  Get Started
                </Link>
              </li>

              <li className="nav-item mx-2 mb-3 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                </form>
              </li>

              <li className="nav-item mx-2 py-2">
                <a href="tel:+919488748528" className="btn btn-success">
                  📞 Call Us: +91 9488748528
                </a>
              </li>

              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Blog Section */}
      <section className="py-5" id="blog">
        <Container>
          <div className="text-center mb-5" data-aos="fade-down">
            <h2 className="fw-bold text-primary">Latest from Our Blog</h2>
            <p className="text-muted">
              Tips, tutorials, and insights to help you get the most out of your
              tools and projects.
            </p>
          </div>

          <Row className="g-4">
            {posts.map((post) => (
              <Col md={4} key={post.id} data-aos="fade-up">
                <Card className="border-0 shadow-sm h-100">
                  <Card.Body>
                    <small className="text-muted d-block mb-2">
                      {post.date}
                    </small>
                    <Card.Title className="fw-bold text-dark">
                      {post.title}
                    </Card.Title>
                    <Card.Text className="text-secondary">
                      {post.excerpt}
                    </Card.Text>
                    <Button
                      href={post.link}
                      variant="outline-primary"
                      className="rounded-pill px-3"
                    >
                      Read More
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>


  

    <section className="py-5" id="services">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="fw-bold text-primary">Our Services</h2>
          <p className="text-muted">
            At <strong>TEAKWOOD</strong>, we do more than sell tools — we help you
            build, repair, and create with confidence.
          </p>
        </div>

        {/* Service Cards */}
        <Row className="g-4">
          {services.map((service) => (
            <Col md={4} key={service.id} data-aos="fade-up" data-aos-delay={service.delay}>
              <Card className="border-0 shadow-sm text-center h-100 p-4">
                <div
                  className="d-flex justify-content-center align-items-center mb-3"
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: 'brown',
                    color: 'white',
                    borderRadius: '50%',
                    margin: '0 auto',
                  }}
                >
                  <i className={`bi ${service.icon} fs-3`}></i>
                </div>
                <Card.Title className="fw-bold text-dark">{service.title}</Card.Title>
                <Card.Text className="text-muted">{service.text}</Card.Text>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  

      {/* Footer */}
      <footer>
        <div
          className="footer-content p-4 d-flex justify-content-around flex-wrap"
          data-aos="slide-right"
        >
          <div className="footer-links">
            <h4>TEAKWOOD</h4>
            <ul>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>SHOP</h3>
            <ul>
              <li>
                <a href="#">All Products</a>
              </li>
              <li>
                <a href="#">Categories</a>
              </li>
              <li>
                <a href="#">Track by Order</a>
              </li>
              <li>
                <a href="#">Quality Check</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>SUPPORT</h3>
            <ul>
              <li>
                <a href="#">Help Center</a>
              </li>
              <li>
                <a href="#">FAQs</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms & Conditions</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="text-white mb-3">Stay Updated</h4>
            <p className="mb-3">
              Subscribe for the latest digital assets & offers.
            </p>
            <form className="d-flex flex-column flex-sm-row gap-2">
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
              />
              <button className="btn btn-danger">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom" data-aos="flip-right">
          <div className="icons" data-aos="flip-right">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-linkedin"></i>
            <i className="bi bi-pinterest"></i>
            <i className="bi bi-whatsapp"></i>
            <i className="bi bi-instagram"></i>
          </div>
          <p>TEAKWOOD &copy; 2025 All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Blog;
