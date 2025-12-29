import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import { CartProvider } from './data/CartContext'

function App() {
    const [isCartOpen, setIsCartOpen] = useState(false)

    return (
        <CartProvider>
            <div className="app">
                <Header onOpenCart={() => setIsCartOpen(true)} />
                <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
                <main>
                    <Hero />
                    <ProductList />
                </main>
            </div>
        </CartProvider>
    )
}

export default App
