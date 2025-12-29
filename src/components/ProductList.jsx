import { Plus } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../data/CartContext';

export default function ProductList() {
    const { addToCart } = useCart();

    return (
        <section className="container" style={{ padding: '4rem 1rem' }}>
            <h3 style={{
                fontSize: '2rem',
                marginBottom: '2rem',
                borderLeft: '4px solid var(--accent-color)',
                paddingLeft: '1rem'
            }}>
                Featured Collection
            </h3>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                {products.map(product => (
                    <div key={product.id} style={{
                        background: 'var(--card-bg)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'transform 0.2s',
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        <div style={{ height: '240px', overflow: 'hidden' }}>
                            <img
                                src={product.image}
                                alt={product.name}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    filter: 'grayscale(20%)',
                                    transition: 'filter 0.3s'
                                }}
                                onMouseEnter={(e) => e.target.style.filter = 'grayscale(0%)'}
                                onMouseLeave={(e) => e.target.style.filter = 'grayscale(20%)'}
                            />
                        </div>

                        <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                                <h4 style={{ margin: 0, fontSize: '1.25rem' }}>{product.name}</h4>
                                <span style={{
                                    color: 'var(--accent-color)',
                                    fontWeight: 'bold',
                                    fontSize: '1.1rem'
                                }}>${product.price}</span>
                            </div>

                            <p style={{ color: '#8b949e', lineHeight: 1.5, flex: 1 }}>{product.description}</p>

                            <button
                                onClick={() => addToCart(product)}
                                className="btn"
                                style={{
                                    marginTop: '1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    width: '100%'
                                }}
                            >
                                <Plus size={18} />
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
