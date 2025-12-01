import React, { useState, useCallback, useEffect } from "react";
import {
  Form,
  Row,
  Col,
  Card,
  Button,
  InputGroup,
  Badge,
  Alert,
} from "react-bootstrap";
import InvoiceItem from "./InvoiceItem";
import InvoiceModal from "./InvoiceModal";

const InvoiceForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currency, setCurrency] = useState("$");
  const [invoiceNumber, setInvoiceNumber] = useState(1);
  const [dateOfIssue, setDateOfIssue] = useState("");
  const [billTo, setBillTo] = useState("");
  const [billToEmail, setBillToEmail] = useState("");
  const [billToAddress, setBillToAddress] = useState("");
  const [billFrom, setBillFrom] = useState("");
  const [billFromEmail, setBillFromEmail] = useState("");
  const [billFromAddress, setBillFromAddress] = useState("");
  const [notes, setNotes] = useState("Thank you for your business!");
  const [total, setTotal] = useState("0.00");
  const [subTotal, setSubTotal] = useState("0.00");
  const [taxRate, setTaxRate] = useState("");
  const [taxAmount, setTaxAmount] = useState("0.00");
  const [discountRate, setDiscountRate] = useState("");
  const [discountAmount, setDiscountAmount] = useState("0.00");
  const [items, setItems] = useState([
    {
      id: 0,
      name: "",
      description: "",
      price: "0.00",
      quantity: 1,
    },
  ]);

  // Helper function to safely parse numbers
  const safeParseFloat = (value) => {
    const parsed = parseFloat(value || 0);
    return isNaN(parsed) ? 0 : parsed;
  };

  const safeParseInt = (value) => {
    const parsed = parseInt(value || 1);
    return isNaN(parsed) || parsed < 1 ? 1 : parsed;
  };

  // Improved calculation with proper number handling
  const handleCalculateTotal = useCallback(() => {
    let subTotalCalc = 0;

    // Calculate subtotal from all items
    items.forEach((item) => {
      const price = safeParseFloat(item.price);
      const quantity = safeParseInt(item.quantity);
      subTotalCalc += price * quantity;
    });

    const subTotalFixed = subTotalCalc.toFixed(2);
    setSubTotal(subTotalFixed);

    // Calculate tax amount
    const taxRateValue = safeParseFloat(taxRate);
    const taxAmountCalc = (subTotalCalc * (taxRateValue / 100)).toFixed(2);
    setTaxAmount(taxAmountCalc);

    // Calculate discount amount
    const discountRateValue = safeParseFloat(discountRate);
    const discountAmountCalc = (
      subTotalCalc *
      (discountRateValue / 100)
    ).toFixed(2);
    setDiscountAmount(discountAmountCalc);

    // Calculate final total
    const totalCalc = (
      subTotalCalc -
      safeParseFloat(discountAmountCalc) +
      safeParseFloat(taxAmountCalc)
    ).toFixed(2);
    setTotal(totalCalc);
  }, [items, taxRate, discountRate]);

  // Use useEffect for real-time calculations
  useEffect(() => {
    handleCalculateTotal();
  }, [handleCalculateTotal]);

  const handleRowDel = (itemToDelete) => {
    if (items.length > 1) {
      const updatedItems = items.filter((item) => item.id !== itemToDelete.id);
      setItems(updatedItems);
    }
  };

  const handleAddEvent = () => {
    const id = (+new Date() + Math.floor(Math.random() * 999999)).toString(36);
    const newItem = {
      id: id,
      name: "",
      price: "0.00",
      description: "",
      quantity: 1,
    };
    setItems([...items, newItem]);
  };

  const onItemizedItemEdit = (evt) => {
    const { id, name, value } = evt.target;

    // Validate numeric inputs
    let validatedValue = value;
    if (name === "price") {
      validatedValue =
        value === "" ? "" : Math.max(0, parseFloat(value) || 0).toString();
    } else if (name === "quantity") {
      validatedValue =
        value === "" ? "1" : Math.max(1, parseInt(value) || 1).toString();
    }

    const updatedItems = items.map((currentItem) => {
      if (currentItem.id == id) {
        return {
          ...currentItem,
          [name]: validatedValue,
        };
      }
      return currentItem;
    });

    setItems(updatedItems);
  };

  const editField = (event) => {
    const { name, value } = event.target;

    // Validate percentage inputs
    let validatedValue = value;
    if (name === "taxRate" || name === "discountRate") {
      if (value !== "") {
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {
          validatedValue = Math.min(100, Math.max(0, numValue)).toString();
        }
      }
    }

    switch (name) {
      case "invoiceNumber":
        setInvoiceNumber(Math.max(1, parseInt(value) || 1));
        break;
      case "dateOfIssue":
        setDateOfIssue(value);
        break;
      case "billTo":
        setBillTo(value);
        break;
      case "billToEmail":
        setBillToEmail(value);
        break;
      case "billToAddress":
        setBillToAddress(value);
        break;
      case "billFrom":
        setBillFrom(value);
        break;
      case "billFromEmail":
        setBillFromEmail(value);
        break;
      case "billFromAddress":
        setBillFromAddress(value);
        break;
      case "notes":
        setNotes(value);
        break;
      case "taxRate":
        setTaxRate(validatedValue);
        break;
      case "discountRate":
        setDiscountRate(validatedValue);
        break;
      default:
        break;
    }
  };

  const onCurrencyChange = (selectedOption) => {
    setCurrency(selectedOption.currency);
  };

  const openModal = (event) => {
    event.preventDefault();
    handleCalculateTotal();
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  // Calculate totals for display
  const itemCount = items.length;
  const hasValidItems = items.some(
    (item) => item.name.trim() !== "" && safeParseFloat(item.price) > 0
  );

  const state = {
    isOpen,
    currency,
    currentDate: new Date().toLocaleDateString(),
    invoiceNumber,
    dateOfIssue,
    billTo,
    billToEmail,
    billToAddress,
    billFrom,
    billFromEmail,
    billFromAddress,
    notes,
    total,
    subTotal,
    taxRate,
    taxAmount,
    discountRate,
    discountAmount,
  };

  return (
    <div className="invoice-form-container" >
      <Form onSubmit={openModal}>
        <Row>
          <Col md={8} lg={9}>
            <Card className="shadow-sm border-0 overflow-hidden">
              <div
                className="p-3"
                style={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                }}
              >
                <div className="d-flex justify-content-between align-items-center text-white">
                  <div>
                    <h3 className="fw-bold mb-1">
                      <i className="bi bi-receipt me-2"></i>
                      HA Invoice
                    </h3>
                    <p className="mb-0 small opacity-90">
                      Professional Invoice Generator
                    </p>
                  </div>
                  <Badge bg="warning" text="dark" className="px-3 py-2 fs-6">
                    <i className="bi bi-calendar-check me-1"></i>
                    {new Date().toLocaleDateString()}
                  </Badge>
                </div>
              </div>

              <div className="p-4 p-xl-5">
                {/* Invoice Header */}
                <Row className="mb-4">
                  <Col md={6}>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-calendar3 text-primary me-2 fs-5"></i>
                      <div className="d-flex align-items-center">
                        <span className="fw-bold me-2">Due Date:</span>
                        <Form.Control
                          type="Date"
                          value={dateOfIssue}
                          name="dateOfIssue"
                          onChange={editField}
                          style={{ maxWidth: "180px" }}
                          required
                        />
                      </div>
                    </div>
                  </Col>
                  <Col md={6} className="text-md-end">
                    <div className="d-flex align-items-center justify-content-md-end">
                      <i className="bi bi-hash text-primary me-2 fs-5"></i>
                      <span className="fw-bold me-2">Invoice Number:</span>
                      <Form.Control
                        type="number"
                        value={invoiceNumber}
                        name="invoiceNumber"
                        onChange={editField}
                        min="1"
                        style={{ maxWidth: "100px" }}
                        required
                      />
                    </div>
                  </Col>
                </Row>

                <hr className="my-4" />

                {/* Billing Information */}
                <Row className="mb-5">
                  <Col md={6}>
                    <div className="billing-section p-3 bg-light rounded-3 h-100">
                      <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-person-check text-success me-2 fs-5"></i>
                        <Form.Label className="fw-bold mb-0 text-success">
                          Bill To:
                        </Form.Label>
                      </div>
                      <Form.Control
                        placeholder="Client name or company"
                        value={billTo}
                        type="text"
                        name="billTo"
                        className="mb-2 border-0 shadow-sm"
                        onChange={editField}
                        autoComplete="name"
                        required
                      />
                      <Form.Control
                        placeholder="client@email.com"
                        value={billToEmail}
                        type="email"
                        name="billToEmail"
                        className="mb-2 border-0 shadow-sm"
                        onChange={editField}
                        autoComplete="email"
                        required
                      />
                      <Form.Control
                        placeholder="Complete billing address"
                        value={billToAddress}
                        type="text"
                        name="billToAddress"
                        className="mb-0 border-0 shadow-sm"
                        autoComplete="address"
                        onChange={editField}
                        required
                      />
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="billing-section p-3 bg-primary bg-opacity-10 rounded-3 h-100">
                      <div className="d-flex align-items-center mb-3">
                        <i className="bi bi-building text-primary me-2 fs-5"></i>
                        <Form.Label className="fw-bold mb-0 text-primary">
                          Bill From:
                        </Form.Label>
                      </div>
                      <Form.Control
                        placeholder="Your name or company"
                        value={billFrom}
                        type="text"
                        name="billFrom"
                        className="mb-2 border-0 shadow-sm"
                        onChange={editField}
                        autoComplete="name"
                        required
                      />
                      <Form.Control
                        placeholder="your@email.com"
                        value={billFromEmail}
                        type="email"
                        name="billFromEmail"
                        className="mb-2 border-0 shadow-sm"
                        onChange={editField}
                        autoComplete="email"
                        required
                      />
                      <Form.Control
                        placeholder="Your business address"
                        value={billFromAddress}
                        type="text"
                        name="billFromAddress"
                        className="mb-0 border-0 shadow-sm"
                        autoComplete="address"
                        onChange={editField}
                        required
                      />
                    </div>
                  </Col>
                </Row>

                {/* Items Section */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="mb-0 fw-bold text-dark">
                      <i className="bi bi-list-ul me-2 text-primary"></i>
                      Invoice Items
                    </h5>
                    <Badge bg="info" className="px-2 py-1">
                      {itemCount} item{itemCount !== 1 ? "s" : ""}
                    </Badge>
                  </div>

                  <InvoiceItem
                    onItemizedItemEdit={onItemizedItemEdit}
                    onRowAdd={handleAddEvent}
                    onRowDel={handleRowDel}
                    currency={currency}
                    items={items}
                  />
                </div>

                {/* Totals Section */}
                <Row className="mt-4 justify-content-end">
                  <Col lg={6}>
                    <Card className="border-0 bg-light">
                      <Card.Body className="p-3">
                        <div className="d-flex justify-content-between align-items-center py-2">
                          <span className="fw-semibold text-muted">
                            Subtotal:
                          </span>
                          <span className="fw-bold fs-6">
                            {currency}
                            {subTotal}
                          </span>
                        </div>

                        {parseFloat(discountAmount) > 0 && (
                          <div className="d-flex justify-content-between align-items-center py-2 text-success">
                            <span className="fw-semibold">
                              Discount ({discountRate}%):
                            </span>
                            <span className="fw-bold">
                              -{currency}
                              {discountAmount}
                            </span>
                          </div>
                        )}

                        {parseFloat(taxAmount) > 0 && (
                          <div className="d-flex justify-content-between align-items-center py-2 text-info">
                            <span className="fw-semibold">
                              Tax ({taxRate}%):
                            </span>
                            <span className="fw-bold">
                              +{currency}
                              {taxAmount}
                            </span>
                          </div>
                        )}

                        <hr className="my-2" />
                        <div className="d-flex justify-content-between align-items-center py-2">
                          <span className="fw-bold fs-5 text-dark">Total:</span>
                          <span
                            className="fw-bold fs-4 text-primary"
                            style={{ fontFamily: "monospace" }}
                          >
                            {currency}
                            {total}
                          </span>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                {/* Notes Section */}
                <hr className="my-4" />
                <div>
                  <div className="d-flex align-items-center mb-3">
                    <i className="bi bi-sticky text-warning me-2 fs-5"></i>
                    <Form.Label className="fw-bold mb-0">
                      Additional Notes:
                    </Form.Label>
                  </div>
                  <Form.Control
                    placeholder="Add any additional notes or terms..."
                    name="notes"
                    value={notes}
                    onChange={editField}
                    as="textarea"
                    className="border-0 bg-light shadow-sm"
                    rows={3}
                  />
                </div>
              </div>
            </Card>
          </Col>

          <Col md={4} lg={3}>
            <div className="sticky-top pt-md-3 pt-xl-4 "  style={{ top: "40px" }}>
              <Card className="shadow-sm border-0 mb-4">
                <Card.Body className="p-3">
                  <Button
                    variant="primary"
                    type="submit"
                    size="lg"
                    className="d-block w-100 mb-3 fw-bold"
                    disabled={!hasValidItems}
                  >
                    <i className="bi bi-eye me-2"></i>
                    Preview Invoice
                  </Button>

                  {!hasValidItems && (
                    <Alert variant="warning" className="small mb-3">
                      <i className="bi bi-exclamation-triangle me-1"></i>
                      Add items to enable preview
                    </Alert>
                  )}

                  <InvoiceModal
                    showModal={isOpen}
                    closeModal={closeModal}
                    info={state}
                    items={items}
                    currency={currency}
                    subTotal={subTotal}
                    taxAmmount={taxAmount}
                    discountAmmount={discountAmount}
                    total={total}
                  />
                </Card.Body>
              </Card>

              <Card className="shadow-sm border-0">
                <Card.Header className="bg-primary text-white">
                  <h6 className="mb-0 fw-bold">
                    <i className="bi bi-gear me-2"></i>
                    Invoice Settings
                  </h6>
                </Card.Header>
                <Card.Body className="p-3">
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold small text-muted text-uppercase">
                      Currency:
                    </Form.Label>
                    <Form.Select
                      onChange={(event) =>
                        onCurrencyChange({ currency: event.target.value })
                      }
                      className="shadow-sm border-0 bg-light"
                      aria-label="Change Currency"
                    >
                      <option value="$">$ USD</option>
                      <option value="£">£ GBP</option>
                      <option value="€">€ EUR</option>
                      <option value="¥">¥ JPY</option>
                      <option value="₹">₹ INR</option>
                      <option value="₿">₿ BTC</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold small text-muted text-uppercase">
                      Tax Rate:
                    </Form.Label>
                    <InputGroup>
                      <Form.Control
                        name="taxRate"
                        type="number"
                        value={taxRate}
                        onChange={editField}
                        className="shadow-sm border-0 bg-light"
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        max="100"
                      />
                      <InputGroup.Text className="bg-primary text-white border-0">
                        %
                      </InputGroup.Text>
                    </InputGroup>
                    {parseFloat(taxAmount) > 0 && (
                      <small className="text-muted">
                        Tax amount: {currency}
                        {taxAmount}
                      </small>
                    )}
                  </Form.Group>

                  <Form.Group>
                    <Form.Label className="fw-semibold small text-muted text-uppercase">
                      Discount Rate:
                    </Form.Label>
                    <InputGroup>
                      <Form.Control
                        name="discountRate"
                        type="number"
                        value={discountRate}
                        onChange={editField}
                        className="shadow-sm border-0 bg-light"
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        max="100"
                      />
                      <InputGroup.Text className="bg-success text-white border-0">
                        %
                      </InputGroup.Text>
                    </InputGroup>
                    {parseFloat(discountAmount) > 0 && (
                      <small className="text-muted">
                        Discount: -{currency}
                        {discountAmount}
                      </small>
                    )}
                  </Form.Group>
                </Card.Body>
              </Card>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default InvoiceForm;
