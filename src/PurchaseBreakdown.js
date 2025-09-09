import React from 'react';
import gcashtestQR from './images/gcashtestQR.png';

const PurchaseBreakdown = ({ item, onConfirmPurchase }) => {
  const shippingCost = 4;
  const itemname = item.name;
  const subtotal = item.price;
  const total = subtotal + shippingCost;

  return (
    <div className="purchase-breakdown">
      <h3>Billing Information</h3>
      <div style={{display:'flex', flexDirection:'row', justifyContent:'center', gap:'20rem'}}>
        <div style={{textAlign:'left'}}>
          <h5>{itemname}</h5>
          <h5>SHIPPING</h5>
          <h5>TOTAL</h5>
        </div>
        <div style={{textAlign:'right', paddingLeft:'7rem'}}>
          <h4>${subtotal}</h4>
          <h5>${shippingCost}</h5>
          <h3>${total}</h3>
        </div>
      </div>
      {/* <p>{itemname}: ${subtotal}</p>
      <p>Shipping: ${shippingCost}</p>
      <p>Total: ${total}</p> */}
      <p>Through your Gcash app, Scan the transfer QR or express send to the Gcash mobile number</p>
      <div><img src={gcashtestQR} alt="gcashQR"></img></div><br />
      <p>Note of the transaction number (sent thru sms) 
& keep a copy of payment transaction</p>
      <button onClick={onConfirmPurchase}>Confirm</button>
    </div>
  );
};

export default PurchaseBreakdown;
