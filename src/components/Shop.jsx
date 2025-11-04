import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, ProgressBar } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/p1.webp';
import img2 from '../assets/images/p2.webp';
import img3 from '../assets/images/p3.jpg';
import img4 from '../assets/images/p4.png';
import img5 from '../assets/images/p5.webp';
import img6 from '../assets/images/p6.webp';
import img7 from '../assets/images/p7.jpg';
import img8 from '../assets/images/p8.webp';
import img9 from '../assets/images/p9.webp';
import img10 from '../assets/images/p10.webp';
import img11 from '../assets/images/p11.webp';
import img12 from '../assets/images/p12.webp';
import img13 from '../assets/images/p13.webp';
import img14 from '../assets/images/p14.webp';
import img15 from '../assets/images/p15.webp';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  
  const products = [
    {
      id: 1,
      name: "Glass Marking Pencil",
      category: "Power Tools",
      price: 699,
      img: img1,
    },
    {
      id: 2,
      name: "Aradlite Wood Gue",
      category: "Hand Tools",
      price: 1999,
      img: img2,
    },
    {
      id: 3,
      name: "Aradlite Mechanix",
      category: "Power Tools",
      price: 399,
      img: img3,
    },
    {
      id: 4,
      name: "Amrow Upvc Cement ",
      category: "Measuring Tools",
      price: 1149,
      img: img4,
    },
    {
      id: 5,
      name: " White Putty Cement",
      category: "Safety Equipment",
      price: 1299,
      img: img5,
    },
    {
      id: 6,
      name: "Screwdriver Set (6pcs)",
      category: "Hand Tools",
      price: 499,
      img: img15,
    },
     {
      id: 6,
      name: "Plier",
      category: "Hand Tools",
      price: 799,
      img: img14,
    }, {
      id: 6,
      name: "Closets",
      category: "Hand Tools",
      price: 9499,
      img: img6,
    }, {
      id: 6,
      name: "Bathsense",
      category: "Hand Tools",
      price: 3499,
      img: img7,
    }, {
      id: 6,
      name: "Health Faucet",
      category: "Hand Tools",
      price: 4299,
      img: img8,
    }, {
      id: 6,
      name: "Asian Paints TruCare Viroprotektor HanDIY",
      category: "Hand Tools",
      price: 1499,
      img: img9,
    }, {
      id: 6,
      name: "Chisels",
      category: "Hand Tools",
      price: 799,
      img: img10,
    }, {
      id: 6,
      name: "Clamp",
      category: "Hand Tools",
      price: 1299,
      img: img11,
    }, {
      id: 6,
      name: "Glue Gun",
      category: "Hand Tools",
      price: 2699,
      img: img12,
    }, {
      id: 6,
      name: "Hacksaw Blade",
      category: "Hand Tools",
      price: 499,
      img: img13,
    },
  ];

  // 🧩 Filter Products
  const filteredProducts = products.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


 const [orderId, setOrderId] = useState("");
  const [tracking, setTracking] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleTrack = (e) => {
    e.preventDefault();
    // Simulated tracking data — in a real app, fetch this from a backend API
    const mockData = {
      "TW12345": {
        status: "Out for Delivery",
        progress: 90,
        location: "Salem, Tamil Nadu",
        estDate: "Nov 4, 2025",
      },
      "TW54321": {
        status: "In Transit",
        progress: 65,
        location: "Chennai, Tamil Nadu",
        estDate: "Nov 5, 2025",
      },
      "TW99999": {
        status: "Order Confirmed",
        progress: 25,
        location: "Warehouse - Coimbatore",
        estDate: "Nov 6, 2025",
      },
    };

    setTracking(mockData[orderId.toUpperCase()] || "not_found");
  };
 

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




      {/* 🛍️ Shop Section */}
      <section className="py-5 bg-light">
        <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="fw-bold text-primary">Our Products</h2>
            <p className="text-muted">
              Explore premium hardware and tools built to perform and last.
            </p>
          </div>

          {/* Filters */}
          <Row className="mb-4" data-aos="fade-up">
            <Col md={4} sm={6} className="mb-3">
              <Form.Select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>All</option>
                <option>Power Tools</option>
                <option>Hand Tools</option>
                <option>Measuring Tools</option>
                <option>Safety Equipment</option>
              </Form.Select>
            </Col>
            <Col md={4} sm={6} className="mb-3">
              <Form.Control
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Col>
          </Row>

          {/* Product Grid */}
          <Row className="g-4">
            {filteredProducts.map((item) => (
              <Col md={4} sm={6} key={item.id} data-aos="zoom-in">
                <Card className="border-0 shadow-sm h-100 text-center">
                  <img
                    src={item.img}
                    alt={item.name} className='img-fluid'
                    style={{
                      height: "200px",
                      objectFit: "contain",
                      padding: "1rem",
                    }}
                  />
                  <Card.Body>
                    <Card.Title className="fw-bold">{item.name}</Card.Title>
                    <Card.Text className="text-muted mb-2">
                      {item.category}
                    </Card.Text>
                    <h5 className="text-success mb-3">₹{item.price}</h5>
                    <Button variant="outline-primary" className="rounded-pill">
                      🛒 Add to Cart
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {filteredProducts.length === 0 && (
            <div className="text-center mt-5">
              <p className="text-muted">No products found.</p>
            </div>
          )}
        </Container>
      </section>

   

 

    <section className="py-5" id="track-order">
      <Container>
        {/* Header */}
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="fw-bold text-primary">Track Your Order</h2>
          <p className="text-muted">
            Enter your order ID below to view the latest delivery updates.
          </p>
        </div>

        <Row className="justify-content-center">
          <Col md={6} data-aos="fade-up">
            <Card className="shadow-sm p-4 border-0">
              <Form onSubmit={handleTrack}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Order ID</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g. TW12345"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    required
                  />
                </Form.Group>
                <Button
                  variant="primary"
                  type="submit"
                  className="w-100 rounded-pill"
                  style={{ backgroundColor: "brown", border: "none" }}
                >
                  Track Order
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>

        {/* Tracking Result */}
        <Row className="justify-content-center mt-4">
          <Col md={8}>
            {tracking && tracking !== "not_found" && (
              <Card
                className="p-4 shadow-sm border-0"
                data-aos="fade-up"
                style={{ backgroundColor: "#fff7f2" }}
              >
                <h5 className="text-primary fw-bold mb-3">Tracking Details</h5>
                <p>
                  <strong>Status:</strong> {tracking.status}
                </p>
                <p>
                  <strong>Current Location:</strong> {tracking.location}
                </p>
                <p>
                  <strong>Estimated Delivery:</strong> {tracking.estDate}
                </p>
                <div className="mt-3">
                  <ProgressBar
                    now={tracking.progress}
                    label={`${tracking.progress}%`}
                    variant="success"
                    striped
                    animated
                  />
                </div>
              </Card>
            )}

            {tracking === "not_found" && (
              <Card
                className="p-4 mt-3 border-0 shadow-sm text-center"
                data-aos="fade-up"
              >
                <h6 className="text-danger fw-bold">
                  ❌ Order not found. Please check your Order ID and try again.
                </h6>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </section>
  

   
    <section className="py-5 mb-5 text-white text-center bg-warning" >
  <Container>
    <h3 className="fw-bold">Let’s Build Something Great Together</h3>
    <p className="mb-4">
      Whether it’s a DIY home project or a large construction site — TEAKWOOD has you covered.
    </p>
    <Button as={Link} to="/contact" variant="light" className="rounded-pill px-4">
      Contact Us Today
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
  
  export default Shop;
  