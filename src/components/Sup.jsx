import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Accordion, Button } from "react-bootstrap";
import { BsHeadset, BsTruck, BsShieldCheck, BsQuestionCircle } from "react-icons/bs";
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



 

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'brown' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        TEAKWOOD
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/blog" className="nav-link text-white d-flex align-items-center">Blog</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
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

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

  
     



    <section className="py-5" id="support">
      <Container>
        {/* Header */}
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="fw-bold text-primary">Help & Support</h2>
          <p className="text-muted">
            We’re committed to helping you with orders, warranties, and all your hardware needs.
          </p>
        </div>

        {/* Support Features */}
        <Row className="text-center g-4 mb-5">
          <Col md={3} data-aos="fade-up">
            <BsHeadset size={40} className="text-primary mb-3" />
            <h6 className="fw-bold text-dark">Customer Service</h6>
            <p className="text-muted small mb-0">
              Get expert help with orders and tools — anytime.
            </p>
          </Col>

          <Col md={3} data-aos="fade-up" data-aos-delay="100">
            <BsTruck size={40} className="text-primary mb-3" />
            <h6 className="fw-bold text-dark">Shipping Support</h6>
            <p className="text-muted small mb-0">
              Track orders and resolve delivery issues quickly.
            </p>
          </Col>

          <Col md={3} data-aos="fade-up" data-aos-delay="200">
            <BsShieldCheck size={40} className="text-primary mb-3" />
            <h6 className="fw-bold text-dark">Warranty Claims</h6>
            <p className="text-muted small mb-0">
              Submit product warranty or replacement requests.
            </p>
          </Col>

          <Col md={3} data-aos="fade-up" data-aos-delay="300">
            <BsQuestionCircle size={40} className="text-primary mb-3" />
            <h6 className="fw-bold text-dark">FAQs</h6>
            <p className="text-muted small mb-0">
              Find answers to the most common customer questions.
            </p>
          </Col>
        </Row>

        {/* FAQ Accordion */}
        <Row className="justify-content-center" data-aos="fade-up">
          <Col lg={8}>
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>How can I track my order?</Accordion.Header>
                <Accordion.Body>
                  Once your order is shipped, you’ll receive a confirmation email
                  with a tracking link. You can also log in to your TEAKWOOD account
                  to view order status anytime.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1">
                <Accordion.Header>What is your return policy?</Accordion.Header>
                <Accordion.Body>
                  We accept returns within 7 days of delivery for unused products in
                  original packaging. Please contact support for assistance with returns.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2">
                <Accordion.Header>Do you offer bulk or business discounts?</Accordion.Header>
                <Accordion.Body>
                  Yes! TEAKWOOD offers special pricing for contractors, builders, and bulk
                  orders. Contact our sales team for a custom quote.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="3">
                <Accordion.Header>How do I reach customer support?</Accordion.Header>
                <Accordion.Body>
                  You can email us at <strong>support@teakwoodhardware.com</strong>  
                  or call <strong>+91 9488748528</strong> Monday–Saturday, 9 AM–6 PM.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>

            <div className="text-center mt-4">
              <a
                href="mailto:support@teakwood.com"
                variant="primary"
                className="rounded-pill px-4"
              >
                Contact Support
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  
    
    
     
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               TEAKWOOD
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> TEAKWOOD &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Sup;
  