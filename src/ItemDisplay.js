import React from 'react';
import GuidebBuy from './components/GuideBuy';

const ItemDisplay = ({ item, onBuyNow }) => {
  return (
    <div>
        <div className="item-display">
        <div className="item-imgbox">
          <img className="item-img" src={item.image} alt={item.name} />
        </div>
        <div>
            <h2>{item.name}</h2>
            <p>Price: ${item.price}</p>
            <button onClick={onBuyNow}>Reserve</button>&nbsp;
            <button className="custom-btn">Custom</button>
        </div>
        </div>
        <GuidebBuy />
    </div>
  );
};

export default ItemDisplay;
