import React, { useEffect, useState } from 'react';
import './Design.css';
import { Link } from 'react-router-dom';

const Designn = () => {
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('cart');
    if (stored) {
      setCart(JSON.parse(stored));
    }
  }, []);

  const handleAddToCart = (name, price, image) => {
    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
    const updatedCart = [...existingCart, { name, price, image }];
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCart(updatedCart); // update local state just to reflect in UI
  };

  return (
    <div className='body-c'>
      <div className='card-area'>
        <div className='wrapper'>
          <div className="box-area">
            <div className='box'>
              <img src="https://images.unsplash.com/photo-1626818590159-04cb9274a5e0?w=600&auto=format&fit=crop&q=60" alt="" />
              <div className="overlay">
                <h3>Dress</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <Link to="/login">Book Now</Link>
              </div>
            </div>
               <div className="box">
                 <img src="https://images.unsplash.com/photo-1671087251136-5e93cf30836c?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                 <div className="overlay">
                     <h3>dress</h3>
                     <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Pariatur amet veniam facilis magni voluptas autem cupiditate aut. Excepturi recusandae delectus consectetur neque aperiam voluptates, harum nemo modi accusamus qui temporibus.</p>
                     <a href="login">book now</a>
                 </div>
             </div>
              <div className="box">
                 <img src="https://images.unsplash.com/photo-1677484368664-18ee4fc78138?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzQyfHxkZXNpZ2luaW5nJTIwZHJlc3MlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D" alt="" />
                 <div className="overlay">
                     <h3>dress</h3>
                     <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Pariatur amet veniam facilis magni voluptas autem cupiditate aut. Excepturi recusandae delectus consectetur neque aperiam voluptates, harum nemo modi accusamus qui temporibus.</p>
                     <a href="login">book now</a>
                </div>
          </div>
            {/* Add other box items here if needed */}
          </div>
        </div>

        <div className="homee">
          <div className="cart-bar">
            <button onClick={() => setShowCart(!showCart)} className="cart-btn">
              🛒 Cart ({cart.length})
            </button>
          </div>

          {showCart && (
            <div className="cart-dropdown">
              <h3>Your Cart</h3>
              {cart.length === 0 ? (
                <p>No items in cart.</p>
              ) : (
                <ul>
                  {cart.map((item, i) => (
                    <li key={i}>{item.name} - ₹{item.price}</li>
                  ))}
                </ul>
              )}
              <Link to="/cart" className="checkout-link">Go to Cart</Link>
            </div>
          )}

          <div className="dress-grid">
            <div className="dress-card">
              <img src="https://images.unsplash.com/photo-1676189676971-2ceedca28d3c?w=600&auto=format" alt="Gown" />
              <h3>Gown</h3>
              <p>Elegant long gown with satin finish.</p>
              <button onClick={() => handleAddToCart('Gown', 4000, 'https://images.unsplash.com/photo-1676189676971-2ceedca28d3c?w=600&auto=format')}>Add to Cart</button>
            </div>

            <div className="dress-card">
              <img src="https://images.unsplash.com/photo-1599445997715-55c4d8853c48?w=600&auto=format" alt="Mini Dress" />
              <h3>Mini Dress</h3>
              <p>Stylish wrap mini dress in wine color.</p>
              <button onClick={() => handleAddToCart('Mini Dress', 3000, 'https://images.unsplash.com/photo-1599445997715-55c4d8853c48?w=600&auto=format')}>Add to Cart</button>
            </div>

              <div className="dress-card">
          <img src="https://mybudgetstore.in/cdn/shop/files/VBS00413.jpg?v=1695989189" alt="Neck Design Dress" className="dress-pic" />
          <h3>Aliya cut</h3>
          <p>Unique neck design dresses to stand out from the crowd.</p>
        <button onClick={() => handleAddToCart('Mini Dress', 2000, "https://mybudgetstore.in/cdn/shop/files/VBS00413.jpg?v=1695989189")}>Add to Cart</button>
          </div>

        
        <div className="dress-card">
          <img src="https://media-api.xogrp.com/images/d8aeb707-1cdc-493d-ae55-4b409d3d7837~rs_768.h-cr_0.36.1600.2169" alt="Wedding Dress" className="dress-pic" />
          <h3>Wedding Dress</h3>
          <p>Beautiful wedding gowns for your special day.</p>
        <button onClick={() => handleAddToCart('Mini Dress', 2000, "https://media-api.xogrp.com/images/d8aeb707-1cdc-493d-ae55-4b409d3d7837~rs_768.h-cr_0.36.1600.2169")}>Add to Cart</button>

        </div>

        
        <div className="dress-card">
          <img src="https://sukritistore.com/cdn/shop/files/WhatsAppImage2023-08-27at10.49.46PM_1.jpg?v=1693306803" alt="Kurti Dress" className="dress-pic" />
          <h3>Kurti Dress</h3>
          <p>Comfortable and elegant kurti dresses for daily wear.</p>
        <button onClick={() => handleAddToCart('Mini Dress', 2000, "https://sukritistore.com/cdn/shop/files/WhatsAppImage2023-08-27at10.49.46PM_1.jpg?v=1693306803" )}>Add to Cart</button>

        </div>
        
        <div className="dress-card">
          <img src="https://www.textileexport.in/media/mceu_20348922611716880011125.jpg" alt="Reception Dress" className="dress-pic" />
          <h3>Reception Dress</h3>
          <p>Elegant and classy dresses perfect for receptions.</p>
        <button onClick={() => handleAddToCart('Mini Dress', 2000, "https://www.textileexport.in/media/mceu_20348922611716880011125.jpg")}>Add to Cart</button>

        </div>
            {/* Add more dress cards like this one */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Designn;
