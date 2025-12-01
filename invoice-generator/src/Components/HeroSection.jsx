import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";

const HeroSection = () => {
  const scrollToInvoiceForm = () => {
    const invoiceSection = document.getElementById("invoice-form-section");
    if (invoiceSection) {
      invoiceSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        className="hero-section position-relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          minHeight: "100vh",
          paddingTop: "120px",
          paddingBottom: "80px",
        }}
      >
        {/* Animated background elements */}
        <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10">
          <div
            className="position-absolute"
            style={{
              top: "10%",
              left: "10%",
              width: "200px",
              height: "200px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
              animation: "float 6s ease-in-out infinite",
            }}
          ></div>
          <div
            className="position-absolute"
            style={{
              top: "60%",
              right: "10%",
              width: "150px",
              height: "150px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
              animation: "float 8s ease-in-out infinite reverse",
            }}
          ></div>
          <div
            className="position-absolute"
            style={{
              bottom: "20%",
              left: "20%",
              width: "100px",
              height: "100px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
              animation: "float 7s ease-in-out infinite",
            }}
          ></div>
        </div>

        <Container className="position-relative">
          <Row className="align-items-center justify-content-center min-vh-75">
            <Col
              lg={6}
              xl={5}
              className="mb-5 mb-lg-0 text-center text-lg-start"
            >
              <div className="hero-content">
                <div className="mb-4">
                  <span className="badge bg-white bg-opacity-20 text-white px-3 py-2 rounded-pill mb-3 d-inline-block">
                    <i className="bi bi-lightning-charge me-1"></i>
                    Fast & Professional
                  </span>
                </div>

                <h1 className="display-3 fw-bold text-white mb-4 lh-1">
                  Create Beautiful
                  <br />
                  <span
                    className="text-warning position-relative"
                    style={{
                      textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                    }}
                  >
                    Invoices
                  </span>
                  <br />
                  in Minutes
                </h1>

                <p className="lead text-white mb-4 opacity-90 fs-5">
                  Streamline your billing process with HA Invoice. Create
                  professional, customizable invoices that make a lasting
                  impression on your clients.
                </p>

                <div className="features-list mb-5">
                  <Row className="g-3">
                    <Col sm={6}>
                      <div className="d-flex align-items-center text-white">
                        <div
                          className="me-3 rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            width: "40px",
                            height: "40px",
                            background: "rgba(255,255,255,0.2)",
                          }}
                        >
                          <i className="bi bi-check2 fs-5"></i>
                        </div>
                        <span className="fw-semibold">Easy to Use</span>
                      </div>
                    </Col>
                    <Col sm={6}>
                      <div className="d-flex align-items-center text-white">
                        <div
                          className="me-3 rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            width: "40px",
                            height: "40px",
                            background: "rgba(255,255,255,0.2)",
                          }}
                        >
                          <i className="bi bi-palette fs-5"></i>
                        </div>
                        <span className="fw-semibold">Professional Design</span>
                      </div>
                    </Col>
                    <Col sm={6}>
                      <div className="d-flex align-items-center text-white">
                        <div
                          className="me-3 rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            width: "40px",
                            height: "40px",
                            background: "rgba(255,255,255,0.2)",
                          }}
                        >
                          <i className="bi bi-download fs-5"></i>
                        </div>
                        <span className="fw-semibold">PDF Export</span>
                      </div>
                    </Col>
                    <Col sm={6}>
                      <div className="d-flex align-items-center text-white">
                        <div
                          className="me-3 rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            width: "40px",
                            height: "40px",
                            background: "rgba(255,255,255,0.2)",
                          }}
                        >
                          <i className="bi bi-shield-check fs-5"></i>
                        </div>
                        <span className="fw-semibold">Secure & Fast</span>
                      </div>
                    </Col>
                  </Row>
                </div>

                <div className="d-flex flex-column flex-sm-row gap-3 align-items-center align-items-lg-start">
                  <Button
                    variant="warning"
                    size="lg"
                    onClick={scrollToInvoiceForm}
                    className="px-5 py-3 fw-bold shadow-lg border-0 rounded-pill"
                    style={{
                      fontSize: "1.1rem",
                      transition: "all 0.3s ease",
                      transform: "scale(1)",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.05)";
                      e.target.style.boxShadow =
                        "0 8px 25px rgba(255,193,7,0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "scale(1)";
                      e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
                    }}
                  >
                    <i className="bi bi-plus-circle-fill me-2"></i>
                    Start Creating Now
                  </Button>

                  <Button
                    variant="outline-light"
                    size="lg"
                    className="px-4 py-3 fw-semibold rounded-pill"
                    onClick={() => {
                      const featuresSection =
                        document.getElementById("features");
                      if (featuresSection) {
                        featuresSection.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    <i className="bi bi-play-circle me-2"></i>
                    Learn More
                  </Button>
                </div>
              </div>
            </Col>

            <Col lg={6} xl={7} className="text-center">
              <div className="hero-visual position-relative">
                <Card
                  className="shadow-lg border-0 mx-auto"
                  style={{
                    maxWidth: "450px",
                    background: "rgba(255,255,255,0.95)",
                    backdropFilter: "blur(10px)",
                    transform:
                      "perspective(1000px) rotateY(-5deg) rotateX(5deg)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1.02)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      "perspective(1000px) rotateY(-5deg) rotateX(5deg) scale(1)";
                  }}
                >
                  <Card.Body className="p-4">
                    <div className="text-center mb-4">
                      <div
                        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                        style={{
                          width: "80px",
                          height: "80px",
                          background:
                            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        }}
                      >
                        <i
                          className="bi bi-receipt text-white"
                          style={{ fontSize: "2.5rem" }}
                        ></i>
                      </div>
                      <h4 className="fw-bold text-dark mb-2">
                        Professional Invoice
                      </h4>
                      <p className="text-muted small mb-3">
                        Sample Invoice #INV-001
                      </p>
                    </div>

                    <div className="invoice-preview">
                      <div className="d-flex justify-content-between align-items-center mb-3 p-2 bg-light rounded">
                        <div>
                          <div className="fw-semibold text-dark">
                            Company Name
                          </div>
                          <div className="small text-muted">
                            invoice@company.com
                          </div>
                        </div>
                        <div className="text-end">
                          <div className="fw-bold text-primary fs-5">
                            $1,250.00
                          </div>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="d-flex justify-content-between py-2 border-bottom border-light">
                          <span className="text-muted small">Service Item</span>
                          <span className="fw-semibold">$500.00</span>
                        </div>
                        <div className="d-flex justify-content-between py-2 border-bottom border-light">
                          <span className="text-muted small">Consultation</span>
                          <span className="fw-semibold">$750.00</span>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fw-bold">Total:</span>
                        <span className="fw-bold text-success fs-5">
                          $1,250.00
                        </span>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                {/* Floating elements around the invoice */}
                <div
                  className="position-absolute top-0 start-0 bg-warning rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "60px",
                    height: "60px",
                    animation: "float 4s ease-in-out infinite",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <i className="bi bi-check2-circle text-white fs-4"></i>
                </div>

                <div
                  className="position-absolute bottom-0 end-0 bg-success rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "50px",
                    height: "50px",
                    animation: "float 5s ease-in-out infinite reverse",
                    transform: "translate(50%, 50%)",
                  }}
                >
                  <i className="bi bi-download text-white fs-5"></i>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .hero-content {
          animation: fadeInUp 1s ease-out;
        }

        .hero-visual {
          animation: fadeInRight 1s ease-out 0.3s both;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .min-vh-75 {
          min-height: 75vh;
        }

        @media (max-width: 991.98px) {
          .hero-section {
            padding-top: 100px !important;
            min-height: auto !important;
          }

          .display-3 {
            font-size: 2.5rem !important;
          }

          .hero-visual .card {
            max-width: 350px !important;
            transform: none !important;
          }

          .hero-visual .card:hover {
            transform: scale(1.02) !important;
          }
        }

        @media (max-width: 575.98px) {
          .display-3 {
            font-size: 2rem !important;
          }

          .lead {
            font-size: 1.1rem !important;
          }

          .hero-visual .card {
            max-width: 300px !important;
          }
        }
      `}</style>
    </>
  );
};

export default HeroSection;
