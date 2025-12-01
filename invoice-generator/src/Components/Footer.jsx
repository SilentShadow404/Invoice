import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-dark text-light position-relative overflow-hidden pt-4 pb-3">
      {/* Gradient overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100 opacity-10"
        style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
      ></div>

      <Container className="position-relative">
        <Row className="g-3">
          {/* Brand */}
          <Col lg={4} md={6}>
            <div className="mb-2">
              <h5 className="fw-bold d-flex align-items-center mb-1">
                <div
                  className="me-2 rounded-3 d-flex align-items-center justify-content-center"
                  style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", width: "40px", height: "40px" }}
                >
                  <i className="bi bi-receipt text-white fs-5"></i>
                </div>
                HA Invoice
              </h5>
              <p className="text-light opacity-75 small mb-0">
                Professional invoices for freelancers and businesses, built with modern tech.
              </p>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6}>
            <h6 className="fw-bold mb-2 small">Quick Links</h6>
            <ul className="list-unstyled mb-0">
              {[
                { name: "Home", icon: "house", href: "#home" },
                { name: "Features", icon: "star", href: "#features" },
                { name: "Templates", icon: "file-earmark", href: "#templates" },
                { name: "About", icon: "info-circle", href: "#about" },
              ].map((link, idx) => (
                <li key={idx} className="mb-1">
                  <a
                    href={link.href}
                    className="text-light text-decoration-none small d-flex align-items-center"
                    style={{ transition: "all 0.2s" }}
                    onMouseEnter={(e) => {
                      e.target.style.color = "#667eea";
                      e.target.style.paddingLeft = "6px";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = "";
                      e.target.style.paddingLeft = "0px";
                    }}
                  >
                    <i className={`bi bi-${link.icon} me-2 text-black`}></i>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          {/* Resources */}
          <Col lg={2} md={6}>
            <h6 className="fw-bold mb-2 small">Resources</h6>
            <ul className="list-unstyled mb-0">
              {[
                { name: "User Guide", icon: "journal-text" },
                { name: "FAQ", icon: "question-circle" },
                { name: "Support", icon: "headset" },
                { name: "Privacy", icon: "shield-lock" },
              ].map((link, idx) => (
                <li key={idx} className="mb-1">
                  <a
                    href="#"
                    className="text-light text-decoration-none small d-flex align-items-center"
                    style={{ transition: "all 0.2s" }}
                    onMouseEnter={(e) => {
                      e.target.style.color = "#667eea";
                      e.target.style.paddingLeft = "6px";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = "";
                      e.target.style.paddingLeft = "0px";
                    }}
                  >
                    <i className={`bi bi-${link.icon} me-2 text-black`}></i>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          {/* Contact & Social */}
          <Col lg={4} md={6}>
            <h6 className="fw-bold mb-2 small">Get In Touch</h6>
            <div className="mb-2 small">
              <div className="d-flex align-items-center mb-1">
                <i className="bi bi-envelope text-black me-2"></i>
                <a href="mailto:haseeb@hainvoice.com" className="text-light text-decoration-none small">
                  haseeb@hainvoice.com
                </a>
              </div>
              <div className="d-flex align-items-center">
                <i className="bi bi-telephone text-black me-2"></i>
                <span className="text-light small">+1 (555) 123-4567</span>
              </div>
            </div>
            <div className="d-flex gap-2 mt-2">
              {[
                { icon: "linkedin", color: "#0077b5" },
                { icon: "twitter", color: "#1da1f2" },
                { icon: "github", color: "#333" },
                { icon: "instagram", color: "#e4405f" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="btn btn-outline-light btn-sm rounded-circle p-1 d-flex align-items-center justify-content-center"
                  style={{ width: "32px", height: "32px", transition: "all 0.2s" }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = social.color;
                    e.target.style.borderColor = social.color;
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "transparent";
                    e.target.style.borderColor = "";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  <i className={`bi bi-${social.icon} fs-6`}></i>
                </a>
              ))}
            </div>
          </Col>
        </Row>

        <hr className="my-3 opacity-25" />

        {/* Bottom Section */}
        <Row className="align-items-center">
          <Col md={8}>
            <p className="mb-0 small text-light opacity-75">
              © {currentYear} <strong>HA Invoice</strong> by Haseeb Akbar. All rights reserved.
            </p>
          </Col>
          <Col md={4} className="text-md-end mt-2 mt-md-0">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={scrollToTop}
              className="px-2 py-1"
              style={{ transition: "all 0.2s" }}
            >
              <i className="bi bi-arrow-up me-1"></i> Top
            </Button>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
