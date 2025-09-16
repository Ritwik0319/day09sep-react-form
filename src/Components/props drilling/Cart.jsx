import React from 'react'

const Cart = ({ PriceItem }) => {
  return (
    <div>
      <h1>Cart</h1>
      <button>{PriceItem}</button>
    </div>
  )
}

export default Cart