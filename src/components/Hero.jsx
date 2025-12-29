export default function Hero() {
    return (
        <section style={{
            padding: '6rem 0',
            textAlign: 'center',
            background: 'linear-gradient(180deg, rgba(22,27,34,0) 0%, rgba(48,54,61,0.2) 100%)'
        }}>
            <div className="container">
                <h2 style={{
                    fontSize: '4rem',
                    lineHeight: 1.1,
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(to right, #fff, #8b949e)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-2px'
                }}>
                    Future of Tech is Here
                </h2>
                <p style={{
                    fontSize: '1.25rem',
                    color: '#8b949e',
                    maxWidth: '600px',
                    margin: '0 auto 2.5rem',
                    lineHeight: 1.6
                }}>
                    Discover premium gadgets designed to elevate your lifestyle.
                    Experience innovation like never before with Lumina's curated collection.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                    <button className="btn" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                        Shop Now
                    </button>
                    <button className="btn-secondary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                        View Collection
                    </button>
                </div>
            </div>
        </section>
    );
}
