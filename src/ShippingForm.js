import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const ShippingForm = ({ item, total, onSubmitForm }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    mobile: '', 
    email: '',
    transactionNumber: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

     // Construct email parameters
     const emailParams = {
      itemName: item.name,
      itemImage: item.image,
      itemPrice: item.price,
      total: total,
      fullName: formData.fullName,
      address: formData.address,
      mobile: formData.mobile,
      email: formData.email,
      transactionNumber: formData.transactionNumber
    };

    emailjs.send(
        'service_gclx7md',    // Replace with your Service ID
        'template_1ykqfiw',   // Replace with your Template ID
      emailParams,
      'm30JvOW8kxU9ZZfyR'        // Replace with your User ID from EmailJS dashboard
    )
    .then((response) => {
      console.log('SUCCESS!', response.status, response.text);
      onSubmitForm(formData);  // Proceed to the summary step
    })
    .catch((err) => {
      console.error('FAILED...', err);
      setError('There was an issue sending your form. Please try again.');
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  };

  return (
    <div className="shipping-form">
      <h3>Shipping Details</h3>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>

        <div>
          <label>Address:</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div><br /><br />
        <div>
          <h5>Contact Information</h5>
          <label>Full Name:</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div><br />
        <div>
          <label>Mobile:</label>
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            required
          />
        </div><br />
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div><br /><br />
        <div>
          <h5>Payment transaction number</h5>
          <label>Transaction Number:</label>
          <input
            type="text"
            name="transactionNumber"
            value={formData.transactionNumber}
            onChange={handleChange}
            required
          />
        </div><br /><br />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default ShippingForm;
