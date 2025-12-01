import React from "react";
import { Form, InputGroup } from "react-bootstrap";

const EditableField = ({ cellData, onItemizedItemEdit }) => {
  const {
    leading,
    textAlign,
    type,
    placeholder,
    min,
    name,
    id,
    value,
    step,
    precision, // Fixed typo from 'presicion'
    max,
  } = cellData;

  return (
    <InputGroup className="my-1 flex-nowrap">
      {leading != null && (
        <InputGroup.Text className="bg-light fw-bold border-0 text-secondary px-2">
          <span
            className="border border-2 border-secondary rounded-circle d-flex align-items-center justify-content-center small"
            style={{ width: "20px", height: "20px" }}
          >
            {leading}
          </span>
        </InputGroup.Text>
      )}
      <Form.Control
        className={textAlign || ""}
        type={type || "text"}
        placeholder={placeholder || ""}
        min={min}
        max={max}
        name={name}
        id={id}
        value={value || ""}
        step={step}
        precision={precision} // Fixed typo
        aria-label={name || placeholder}
        onChange={onItemizedItemEdit}
        required
      />
    </InputGroup>
  );
};

export default EditableField;
