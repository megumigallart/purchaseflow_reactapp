import React from 'react';

const Catalog = ({ items, onSelectItem }) => {
  return (
    <div>
      {/* <h4>Select your item</h4> */}
      <div>
        <h4 style={{textAlign: 'left'}}>All products
          <button className="custom-btn">filter</button>
        </h4>

      </div>
        <div className="catalog">
        {items.map((item) => (
            <div key={item.id} className="catalog-item" onClick={() => onSelectItem(item)}>
              <img className="catalog-img" src={item.image} alt={item.name} />
              <h5>{item.name}</h5>
            {/* <p>Price: ${item.price}</p> */}
            </div>
        ))}
        </div>
    </div>  
  );
};

export default Catalog;
