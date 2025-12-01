import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

const NavigationBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToInvoiceForm = () => {
    const invoiceSection = document.getElementById("invoice-form-section");
    if (invoiceSection) {
      invoiceSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`navbar-custom transition-all ${
        isScrolled ? "navbar-scrolled" : "navbar-top"
      }`}
      style={{
        background: isScrolled
          ? "rgba(255, 255, 255, 0.95)"
          :  "rgba(255, 255, 255, 0.95)",
        backdropFilter: isScrolled ? "blur(10px)" : "none",
        boxShadow: isScrolled
          ? "0 2px 20px rgba(0,0,0,0.1)"
          : "0 2px 10px rgba(0,0,0,0.05)",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <Container>
        <Navbar.Brand
          href="#home"
          className={`fw-bold fs-3 brand-hover ${
            isScrolled ? "text-dark" : "text-dark"
          }`}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{
            transition: "all 0.3s ease",
            cursor: "pointer",
          }}
        >
          <i className="bi bi-receipt me-2"></i>
          HA Invoice
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          style={{
            border: "none",
            boxShadow: "none",
          }}
        >
          <span
            className={`navbar-toggler-icon ${
              isScrolled ? "dark-toggler" : ""
            }`}
          ></span>
        </Navbar.Toggle>

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link
              href="#home"
              className={`fw-semibold nav-link-custom ${
                isScrolled ? "text-dark" : "text-dark"
              }`}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              style={{ transition: "all 0.3s ease" }}
            >
              <i className="bi bi-house-door me-1"></i>
              Home
            </Nav.Link>

            <Nav.Link
              href="#features"
              className={`fw-semibold nav-link-custom ${
                isScrolled ? "text-dark" : "text-dark"
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("features");
              }}
              style={{ transition: "all 0.3s ease" }}
            >
              <i className="bi bi-star me-1"></i>
              Features
            </Nav.Link>

            <Nav.Link
              href="#about"
              className={`fw-semibold nav-link-custom ${
                isScrolled ? "text-dark" : "text-dark"
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
              style={{ transition: "all 0.3s ease" }}
            >
              <i className="bi bi-info-circle me-1"></i>
              About
            </Nav.Link>

            <Nav.Link
              href="#contact"
              className={`fw-semibold nav-link-custom ${
                isScrolled ? "text-dark" : "text-dark"
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              style={{ transition: "all 0.3s ease" }}
            >
              <i className="bi bi-envelope me-1"></i>
              Contact
            </Nav.Link>

            <Button
              variant={isScrolled ? "primary" : "primary"}
              className="ms-3 fw-semibold px-3 py-2"
              onClick={scrollToInvoiceForm}
              style={{
                borderRadius: "25px",
                transition: "all 0.3s ease",
                border: isScrolled ? "2px solid #0d6efd" : "2px solid #0d6efd",
              }}
            >
              <i className="bi bi-plus-circle me-1"></i>
              Create Invoice
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>

      <style jsx>{`
        .navbar-custom {
          padding: 1rem 0;
        }

        .navbar-scrolled {
          padding: 0.5rem 0;
        }

        .brand-hover:hover {
          transform: scale(1.05);
        }

        .nav-link-custom {
          position: relative;
          margin: 0 0.5rem;
          padding: 0.5rem 1rem !important;
          border-radius: 25px;
          transition: all 0.3s ease;
        }

        .nav-link-custom:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }

        .navbar-scrolled .nav-link-custom:hover {
          background: rgba(13, 110, 253, 0.1);
        }

        .dark-toggler {
          filter: invert(1);
        }

        @media (max-width: 991.98px) {
          .navbar-nav {
            padding: 1rem 0;
          }

          .nav-link-custom {
            margin: 0.2rem 0;
            text-align: center;
          }
        }
      `}</style>
    </Navbar>
  );
};

export default NavigationBar;
