import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Image } from "react-bootstrap";
import storeName from '../assets/images/a.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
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

  
     
   
    


    <section className="py-5 bg-light">
      <Container>
        <Row className="align-items-center g-4">
          <Col lg={7}>
            <small className="text-primary fw-semibold text-uppercase">
              About Us
            </small>
            <h2 className="mt-2 display-6 fw-bold">TEAKWOOD</h2>
            <p className="lead text-muted">'Tools that work as hard as you do'</p>
            <p className="text-dark"> `Welcome to Teakwood, your one-stop online destination for high-quality hardware, tools, and home improvement supplies. We make projects easier, faster, and more affordable with fast shipping and expert support.`,
 For over a decade, TEAKWOOD has been the go-to destination for hardware,
          tools, and building materials across India. Our mission is to empower
          craftsmen, homeowners, and industries with quality products that last.</p>

          

            <div className="mt-4 d-flex gap-2">
              <Button variant="primary" size="lg" href="#shop">
                Shop Now
              </Button>
              <Button variant="outline-primary" size="lg" href="#contact">
                Contact Us
              </Button>
            </div>
          </Col>

          <Col lg={5}>
            <div className="ratio ratio-4x3 rounded-3 overflow-hidden shadow">
<img src={storeName} alt="hardware image" className='img-fluid' style={{borderRadius:'12px'}}/>

            </div>
            <p className="mt-3 small text-muted">
              Featuring curated products, fast delivery, and support from experts who care.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
 
  
    <section className="py-5 bg-white">
      <Container>
        <div className="text-center mb-5">
          <small className="text-primary fw-semibold text-uppercase">
            Our Purpose
          </small>
          <h2 className="mt-2 display-6 fw-bold"> Vision & Mission</h2>
          <p className="text-muted">
            What drives us every day to serve our customers better.
          </p>
        </div>

        <Row className="g-4">
          <Col md={6}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body>
                <Card.Title className="fw-bold text-primary">Our Vision</Card.Title>
                <Card.Text className="text-secondary mt-3">
                    To be the most trusted and customer-focused hardware destination, empowering builders, makers, and homeowners with quality tools and innovative solutions.

                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body>
                <Card.Title className="fw-bold text-primary">Our Mission</Card.Title>
                <Card.Text className="text-secondary mt-3">
                    To deliver reliable hardware, expert support, and exceptional value to every customer — helping them build, repair, and create with confidence.

                </Card.Text>
              </Card.Body>
            </Card>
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
  
  export default About;
  