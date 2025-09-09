import React from 'react';

const Summary = ({ item, shippingDetails }) => {
  return (
    <div className="summary">
      <h3>Order Summary</h3>
      <p>Item: {item.name}</p>
      <p>Price: ${item.price}</p>
      <p>Shipping Address: {shippingDetails.address}</p>
      <p>Full Name: {shippingDetails.fullName}</p>
      <p>Mobile: {shippingDetails.mobile}</p>
      <p>Email: {shippingDetails.email}</p>
      <p>Transaction #: {shippingDetails.transactionNumber}</p>
      <h4>Thank you for your purchase!</h4>
    </div>
  );
};

export default Summary;
