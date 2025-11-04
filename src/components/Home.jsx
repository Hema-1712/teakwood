import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Container, Row, Col, Button, Card } from "react-bootstrap";

import heroImg from "../assets/images/h.jpg"; 
import icon1 from '../assets/images/i1.jpg';
import icon2 from '../assets/images/i2.jpg';
import icon3 from '../assets/images/i3.jpg';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


 const highlights = [
    {
      id: 1,
      icon: "bi-truck",
      title: "Fast Nationwide Delivery",
      text: "Get your tools delivered quickly and safely, anywhere in India.",
      delay: 0,
    },
    {
      id: 2,
      icon: "bi-tools",
      title: "Quality Hardware & Tools",
      text: "Choose from trusted brands known for performance and durability.",
      delay: 100,
    },
    {
      id: 3,
      icon: "bi-headset",
      title: "24/7 Expert Support",
      text: "Our team is here to help with advice, repairs, and replacements.",
      delay: 200,
    },
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "Cordless Power Drill",
      price: "₹3,999",
      image: icon1,
    },
    {
      id: 2,
      name: "Heavy Duty Hammer",
      price: "₹799",
      image: icon2,
    },
    {
      id: 3,
      name: "Precision Screwdriver Set",
      price: "₹499",
      image: icon3,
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

  





 
      {/* Hero Section */}
      <section
        className="py-5 text-white"
        style={{
   background: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${heroImg}) center/cover no-repeat`,        }}
      >
        <Container className="text-center py-5" data-aos="fade-up">
          <h1 className="display-5 text-light fw-bold">Welcome to TEAKWOOD</h1>
          <p className="lead mb-4 text-light">
            Your trusted hardware partner for tools, building materials, and DIY supplies.
          </p>
          <Button
            as={Link}
            to="/shop"
            variant="success"
            size="lg"
            className="rounded-pill px-4"
          >
            Shop Now
          </Button>
        </Container>
      </section>

      {/* Highlights Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="g-4 text-center">
            {highlights.map((item) => (
              <Col md={4} key={item.id} data-aos="fade-up" data-aos-delay={item.delay}>
                <Card className="border-0 shadow-sm p-4 h-100">
                  <i
                    className={`bi ${item.icon} fs-1 text-success mb-3`}
                  ></i>
                  <h5 className="fw-bold text-dark">{item.title}</h5>
                  <p className="text-muted">{item.text}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5" data-aos="fade-down">
            <h2 className="fw-bold text-primary">Featured Products</h2>
            <p className="text-muted">
              Explore our top-selling tools and hardware trusted by professionals.
            </p>
          </div>
          <Row className="g-4">
            {featuredProducts.map((product) => (
              <Col md={4} key={product.id} data-aos="zoom-in">
                <Card className="border-0 shadow-sm h-100">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className='img-fluid'
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <Card.Body className="text-center">
                    <Card.Title className="fw-bold">{product.name}</Card.Title>
                    <Card.Text className="text-success fw-semibold">
                      {product.price}
                    </Card.Text>
                    <Button
                      as={Link}
                      to="/shop"
                      variant="outline-primary"
                      className="rounded-pill px-3"
                    >
                      View Product
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

   
    
 <section className="py-5 bg-light">
  <Container>
    <div className="text-center mb-4" data-aos="fade-down">
      <h2 className="fw-bold text-primary">Our Trusted Brands</h2>
      <p className="text-muted">
        We proudly supply tools and materials from the most reliable manufacturers.
      </p>
    </div>
    <Row className="text-center align-items-center justify-content-center g-4">
      {["Bosch", "Stanley", "Black & Decker", "Makita", "Hitachi"].map((brand, i) => (
        <Col md={2} key={i} data-aos="zoom-in" data-aos-delay={i * 100}>
          <div
            className="border rounded-3 p-3 bg-white shadow-sm"
            style={{ height: "100px", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <h6 className="fw-bold text-dark mb-0">{brand}</h6>
          </div>
        </Col>
      ))}
    </Row>
  </Container>
</section>


    <section className="py-5">
  <Container>
    <div className="text-center mb-5 text-white" data-aos="fade-down">
      <h2 className="fw-bold">What Our Customers Say</h2>
      <p>Real feedback from builders, homeowners, and DIYers who trust TEAKWOOD.</p>
    </div>
    <Row className="g-4">
      {[
        {
          name: "Ravi Kumar",
          feedback:
            "TEAKWOOD has all the professional tools I need — fast delivery and excellent service every time!",
        },
        {
          name: "Priya Sharma",
          feedback:
            "Their quality and customer support are unmatched. I always recommend TEAKWOOD to fellow builders.",
        },
        {
          name: "Manoj Patel",
          feedback:
            "The online ordering experience was smooth, and my power tools arrived in perfect condition.",
        },
      ].map((item, index) => (
        <Col md={4} key={index} data-aos="fade-up" data-aos-delay={index * 100}>
          <Card className="h-100 border-0 shadow-sm text-center p-4">
            <i className="bi bi-chat-left-quote fs-1 text-success mb-3"></i>
            <Card.Text className="text-muted">"{item.feedback}"</Card.Text>
            <h6 className="fw-bold mt-3 text-dark">{item.name}</h6>
          </Card>
        </Col>
      ))}
    </Row>
  </Container>
</section>

    
       {/* Call to Action */}
      <section
        className="py-5 bg-warning text-white text-center mb-5"
        
      >
        <Container>
          <h3 className="fw-bold">Need Help Choosing the Right Tool?</h3>
          <p className="mb-4">
            Our experts are ready to assist you with personalized advice and support.
          </p>
          <Button
            as={Link}
            to="/contact"
            variant="light"
            className="rounded-pill px-4"
          >
            Contact Us
          </Button>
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
  
  export default Home;
  