import { useState } from 'react'
import { products } from './data/products'
import Header from './components/Header'
import Banner from './components/Banner'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

export default function App() {
  const [cartItems, setCartItems] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [query, setQuery] = useState('')

  function addToCart(product) {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((i) => i.id !== id))
  }

  function changeQty(id, qty) {
    if (qty < 1) {
      removeFromCart(id)
      return
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty } : i))
    )
  }

  const cartCount = cartItems.reduce((n, i) => n + i.qty, 0)
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div
      style={{
        fontFamily: 'Arial, Helvetica, sans-serif',
        background: '#EAEDED',
        minHeight: '100vh',
      }}
    >
      <Header
        cartCount={cartCount}
        onCartClick={() => setShowCart(true)}
        query={query}
        onSearch={setQuery}
        onHome={() => setShowCart(false)}
      />
      {showCart ? (
        <Cart
          cartItems={cartItems}
          onRemove={removeFromCart}
          onChangeQty={changeQty}
          onClose={() => setShowCart(false)}
        />
      ) : (
        <>
          <Banner />
          <ProductList products={filtered} onAddToCart={addToCart} />
        </>
      )}
    </div>
  )
}
