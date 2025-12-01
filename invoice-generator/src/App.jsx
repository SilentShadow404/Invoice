import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";
import "./App.css";
import NavigationBar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import InvoiceForm from "./Components/InvoiceForm";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <div className="App d-flex flex-column min-vh-100">
      <NavigationBar />
      <HeroSection />
      <main className="flex-grow-1">
        <section id="invoice-form-section" className="py-5">
          <Container>
            <div className="text-center mb-5">
              <h2 className="display-6 fw-bold text-dark mb-3">
                Create Your Invoice
              </h2>
              <p className="lead text-muted">
                Fill in the details below to generate your professional invoice
              </p>
            </div>
            <InvoiceForm />
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
