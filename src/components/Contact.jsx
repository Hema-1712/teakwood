import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { BsGeoAltFill, BsTelephoneFill, BsEnvelopeFill } from "react-icons/bs";
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Contact() {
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

  
     



    <section className="py-5 bg-light" id="contact">
      <Container>
        {/* Header */}
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="fw-bold text-primary">Contact Us</h2>
          <p className="text-muted">
            Need help choosing the right tools or tracking your order?  
            The TEAKWOOD team is here to help.
          </p>
        </div>

        {/* Contact Info */}
        <Row className="g-4 mb-5">
          <Col md={4} data-aos="fade-up">
            <Card className="border-0 shadow-sm text-center p-4 h-100">
              <BsGeoAltFill size={32} className="text-primary mb-3" />
              <h6 className="fw-bold text-dark">Our Location</h6>
              <p className="text-muted mb-0">
                45 Industrial Estate Road,<br />Salem, Tamil Nadu, India
              </p>
            </Card>
          </Col>

          <Col md={4} data-aos="fade-up" data-aos-delay="100">
            <Card className="border-0 shadow-sm text-center p-4 h-100">
              <BsTelephoneFill size={32} className="text-primary mb-3" />
              <h6 className="fw-bold text-dark">Call Us</h6>
              <p className="text-muted mb-1">+91 9488748528</p>
              <Button
                href="tel:+919488748528"
                variant="primary"
                className="rounded-pill px-3"
              >
                Call Now
              </Button>
            </Card>
          </Col>

          <Col md={4} data-aos="fade-up" data-aos-delay="200">
            <Card className="border-0 shadow-sm text-center p-4 h-100">
              <BsEnvelopeFill size={32} className="text-primary mb-3" />
              <h6 className="fw-bold text-dark">Email Us</h6>
              <p className="text-muted mb-1">support@teakwood.com</p>
              <Button
                href="mailto:support@teakwoodhardware.com"
                variant="outline-primary"
                className="rounded-pill px-3"
              >
                Send Mail
              </Button>
            </Card>
          </Col>
        </Row>

        {/* Contact Form & Map */}
        <Row className="align-items-center g-4">
          <Col md={6} data-aos="fade-right">
            <h4 className="fw-bold text-primary mb-3">Send Us a Message</h4>
            <Form>
              <Form.Group className="mb-3">
                <Form.Control type="text" placeholder="Your Name" required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control type="email" placeholder="Your Email" required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control type="text" placeholder="Subject" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Your Message"
                  required
                />
              </Form.Group>
              <Button variant="primary" type="submit" className="rounded-pill px-4">
                Send Message
              </Button>
            </Form>
          </Col>

          {/* Google Map */}
          <Col md={6} data-aos="fade-left">
            <div className="ratio ratio-4x3 shadow-sm rounded overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.7588650245364!2d78.14601417456613!3d11.664325688548262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf0f4b2a2bda7%3A0x17ecbf0b0b5b3ad5!2sSalem%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1698000000000!5m2!1sen!2sin"
                title="TEAKWOOD Hardware Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="eager"
              ></iframe>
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
  
  export default Contact;
  