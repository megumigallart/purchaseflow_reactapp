import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Catalog from './Catalog';
import ItemDisplay from './ItemDisplay';
import PurchaseBreakdown from './PurchaseBreakdown';
import ShippingForm from './ShippingForm';
import Summary from './Summary';
import Akio from './images/Akio.jpg'
import Eiko from './images/eiko.jpg'
import Haru from './images/haru.jpg'
import Moon from './images/Moon.jpg'
import Himi from './images/himi.jpeg'

const App = () => {
  const [items] = useState([
    { 
      id: 1, name: 'Akio', price: 10, color: 'Amethysts', image: Akio },
    { id: 2, name: 'Eiko', price: 20, image: Eiko },
    { id: 3, name: 'Haru', price: 30, image: Haru },
    { id: 4, name: 'Moon', price: 40, image: Moon },
    { id: 5, name: 'Himi', price: 30, image: Himi },
  ]);   

  const [selectedItem, setSelectedItem] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [shippingDetails, setShippingDetails] = useState(null);

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    setShowBreakdown(false);
    setShowForm(false);
    setShowSummary(false);
  };

  const handleBuyNow = () => {
    setShowBreakdown(true);
  };

  const handleConfirmPurchase = () => {
    setShowBreakdown(false);
    setShowForm(true);
  };

  const handleSubmitForm = (details) => {
    setShippingDetails(details);
    setShowSummary(true);
  };

  return (
    
    <div>
      <div className="nav">
        <nav class="navbar">
          <div class="navbar-container">
            {/* <a href="#home" class="navbar-logo">MyBrand</a> */}
            <ul class="navbar-links">
              <li><a href=".">Home</a></li>
              {/* <li><a href="#catalog">Catalog</a></li> */}
              <li><a href="#about">About</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="App container">

        {/* <h1 style={{margin:'0.1rem'}}>めぐみ</h1><p style={{marginTop:'0.1rem'}}>me-gu-mi</p> */}
        <h5>designer handcrafted apparel</h5>
        {/* <h5 style={{marginTop:'0.2rem', fontStyle:'italic', textTransform:'uppercase'}}>designer handcrafted apparel</h5> */}

        {!selectedItem && <Catalog items={items} onSelectItem={handleSelectItem} />}
        
        {selectedItem && !showBreakdown && !showForm && !showSummary && (
          <ItemDisplay item={selectedItem} onBuyNow={handleBuyNow} />
        )}
        
        {showBreakdown && (
          <PurchaseBreakdown item={selectedItem} onConfirmPurchase={handleConfirmPurchase} />
        )}
        
        {showForm && (
          <ShippingForm item={selectedItem} onSubmitForm={handleSubmitForm}
            />
        )}

        {showSummary && (
          <Summary item={selectedItem} shippingDetails={shippingDetails} />
        )}
      </div>
    </div>
  );
};

export default App;
