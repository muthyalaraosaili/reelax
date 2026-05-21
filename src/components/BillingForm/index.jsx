import { useState } from "react";
import InputField from "../InputField";
import "./index.css";

function BillingForm() {
  const [formData, setFormData] = useState({
    company: "abhigyan",
    email: "abhigyan.pandey@getreelax.com",
    gst: "",
    pan: "",
    premise: "",
    street: "",
    state: "",
    city: "",
    country: "India",
    pin: "",
  });

  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: "" });
  };

  const saveDetails = () => {
    const newErrors = {};

    if (!formData.premise) newErrors.premise = "Premise/House no. is required";
    if (!formData.street) newErrors.street = "Street is required";
    if (!formData.state) newErrors.state = "State selection is required";
    if (!formData.city) newErrors.city = "City selection is required";
    if (!formData.pin) newErrors.pin = "Pin code is required";

    setErrors(newErrors);
  };

  return (
    <section className="billing-card">
      <h1>Review your details</h1>

      <div className="billing-title">
        <h2>Billing Information</h2>
        <p>Please provide your official billing coordinates below.</p>
      </div>

      <div className="form-grid">
        <InputField
          label="Company Name"
          value={formData.company}
          onChange={(e) => updateField("company", e.target.value)}
        />

        <InputField
          label="Email Address"
          value={formData.email}
          onChange={(e) => updateField("email", e.target.value)}
        />

        <InputField
          label="GST Number (optional)"
          placeholder="GST Number"
          value={formData.gst}
          onChange={(e) => updateField("gst", e.target.value)}
        />

        <InputField
          label="PAN Number (optional)"
          placeholder="PAN Number"
          value={formData.pan}
          onChange={(e) => updateField("pan", e.target.value)}
        />

        <InputField
          label="Premise/House no."
          placeholder="Premise/House no."
          value={formData.premise}
          onChange={(e) => updateField("premise", e.target.value)}
          error={errors.premise}
        />

        <InputField
          label="Street"
          placeholder="Street"
          value={formData.street}
          onChange={(e) => updateField("street", e.target.value)}
          error={errors.street}
        />

        <div className="input-group">
          <label>State</label>
          <select
            className={errors.state ? "select-field input-error" : "select-field"}
            value={formData.state}
            onChange={(e) => updateField("state", e.target.value)}
          >
            <option value="">Select state</option>
            <option value="Telangana">Telangana</option>
            <option value="Andhra Pradesh">Andhra Pradesh</option>
            <option value="Karnataka">Karnataka</option>
          </select>
          {errors.state && <p className="error-text">{errors.state}</p>}
        </div>

        <div className="input-group">
          <label>City</label>
          <select
            className={errors.city ? "select-field input-error" : "select-field"}
            value={formData.city}
            onChange={(e) => updateField("city", e.target.value)}
          >
            <option value="">Select city</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Vijayawada">Vijayawada</option>
            <option value="Bengaluru">Bengaluru</option>
          </select>
          {errors.city && <p className="error-text">{errors.city}</p>}
        </div>

        <InputField
          label="Country"
          value={formData.country}
          disabled
        />

        <InputField
          label="Pin Code"
          placeholder="Pincode"
          value={formData.pin}
          onChange={(e) => updateField("pin", e.target.value)}
          error={errors.pin}
        />
      </div>

      <div className="form-actions">
        <button className="cancel-btn">Cancel</button>
        <button className="save-btn" onClick={saveDetails}>
          Save Details
        </button>
      </div>
    </section>
  );
}

export default BillingForm;