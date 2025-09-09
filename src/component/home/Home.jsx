import React, { useState } from 'react'
import './Home.css'
import { Link } from 'react-router-dom'


const Home = () => {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };


  return (

    <div className='homee'>

       <div className='back'>
        
        <h1 className='text'>DAY <br /> <br /> DREAM</h1>
    </div>
     <div className="cart-bar1">
        <button className="cart-btnn2" onClick={() => setShowCart(!showCart)}>
          🛒 Cart ({cart.length})
        </button>
      </div>

      {showCart && (
        <div className="cart-dropdown1">
          <h3>Cart Items</h3>
          {cart.length === 0 ? <p>No items in cart.</p> : (
            <ul>
              {cart.map((item, idx) => (
                <li key={idx}>{item.name} - ₹{item.price}</li>
              ))}
            </ul>
          )}
        </div>
      )}
        <h2 className='find'>FIND YOUR WAY</h2>
    <div className='boddy'>
    <div className='container'>
      <div className='card'>
        <div className='front'>
        </div>

        <div className='back-side'>
        <h2 className='title'> GOWN</h2>
        <p>A gown dress is a long, elegant garment typically made from smooth fabrics like silk or stain. <br />
        iIt often features a fitted top and flowing skirt that reaches the floor</p>
        <button className='btn-h' onClick={() => addToCart({ name: 'Gown', price: 4000 })}>Add to Cart</button>
        </div>
      </div>
    </div>

    <div className='container'>
      <div className='card'>
        <div className='front-one'>
        </div>

        <div className='back-side'>
        <h2 className='title'>MINI DRESSES</h2>
        <p>Elevate your style with this elegant wrap-style mini dress,
          <br /> designed in a rich wine hue</p>
        <button className='btn-h' onClick={() => addToCart({ name: 'Mini dress', price: 3000 })}>Add to Cart</button>
        </div>
      </div>
    </div>
    <div className='container'>
      <div className='card'>
        <div className='front-two'>
        </div>

        <div className='back-side'>
        <h2 className='title'> NECK DESIGN</h2>
        <p></p>
        <button className='btn-h' onClick={() => addToCart({ name: 'Mini dress', price: 3000 })}>Add to Cart</button>
        </div>
      </div>
    </div>
    </div>

<div className='trad'>
    <div className='container-tra'>
      <div className='card-tra'>
        <div className='front-tra'>
        </div>

        <div className='back-side-tra'>
        <h2 className='title-tra'>WEDDING DRESSES </h2>
        <p>Beautiful desings</p>
        <button className='btn-h' onClick={() => addToCart({ name: 'wedding dress', price: 3000 })}>Add to Cart</button>
        </div>
      </div>
    </div>

    <div className='container-tra'>
      <div className='card-tra'>
        <div className='front-tra-one'>
        </div>

        <div className='back-side-tra'>
        <h2 className='title-tra'>KURTI DRESSES</h2>
        <p></p>
        <button className='btn-h' onClick={() => addToCart({ name: 'kurti dress', price: 3000 })}>Add to Cart</button>
        </div>
      </div>
    </div>

    <div className='container-tra'>
      <div className='card-tra'>
        <div className='front-tra-two'>
        </div>

        <div className='back-side-tra'>
        <h2 className='title-tra'> RECEPTION DRESSES</h2>
        <button className='btn-h' onClick={() => addToCart({ name: 'reception dress', price: 3000 })}>Add to Cart</button>

        <p></p>
        </div>
      </div>
    </div>
    </div>

</div>

  
  )
}

export default Home