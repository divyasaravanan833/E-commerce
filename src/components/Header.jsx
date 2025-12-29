import { ShoppingBag, Search, Menu } from 'lucide-react';
import { useCart } from '../data/CartContext';

export default function Header({ onOpenCart }) {
    const { cartCount } = useCart();

    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            backgroundColor: 'rgba(13, 17, 23, 0.8)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--border-color)'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '80px'
            }}>
                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="btn-secondary" style={{ padding: '0.5rem', border: 'none' }}>
                        <Menu size={24} />
                    </button>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0, letterSpacing: '-0.5px' }}>
                        LUMINA
                    </h1>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="btn-secondary" style={{ padding: '0.5rem', border: 'none' }}>
                        <Search size={24} />
                    </button>

                    <button
                        onClick={onOpenCart}
                        className="btn"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            position: 'relative',
                            padding: '0.5rem 1rem'
                        }}
                    >
                        <ShoppingBag size={20} />
                        <span style={{ fontSize: '0.9rem' }}>Cart</span>
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-5px',
                                right: '-5px',
                                backgroundColor: '#f78166',
                                color: 'white',
                                borderRadius: '50%',
                                width: '20px',
                                height: '20px',
                                fontSize: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '2px solid var(--bg-color)'
                            }}>
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
}
