import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])

  useEffect(
    () => {
      fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then(data => setProducts(data.products))
        .catch(err => console.error(err))
    }, []
  )

  return (
    <div className="container">
      <header className="app-header">
        <h1> User profile list</h1>
      </header>
      

      <div className="product-grid">
        {products.map((prod) => (
          <div className="product-card" key={prod.id}>
            <div className="image-container">
              <img src={prod.thumbnail} alt={prod.title} loading="lazy" />
              <div className="tag">{prod.brand || 'Generic'}</div>
            </div>
            <div className="card-content">
              <div className="category-badge">{prod.category}</div>
              <h3>{prod.title}</h3>
              <div className="price-row">
                <span className="price">₹{prod.price}</span>
                <button className="add-btn">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App