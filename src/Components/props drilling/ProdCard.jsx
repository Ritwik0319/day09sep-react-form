import React from 'react'
import Cart from './Cart';

const ProdCard = ({ item }) => {
  console.log(item.description.split(" ").slice(0, 10).join(" "));

  return (
    <div>ProdCard
      <div>
        <img src={item.image} alt={item.title} />
        <h3>{item.title}</h3>
        <p>Category :{item.category}</p>
        <p>{item.description.split(" ").slice(0, 10).join(" ")}</p>
        <p>Rating's :{item.rating.rate}</p>
        <p>Available: {item.rating.count}</p>
        <Cart PriceItem={item.price} />
      </div>
    </div>
  )
}

export default ProdCard