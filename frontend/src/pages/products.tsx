import ProductCard from '../components/ProductCard';

const products = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling bluetooth headphones with 30h battery',
    price: 249900,
    currency: 'COP',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Fitness tracker with heart rate monitor, GPS and sleep tracking',
    price: 399900,
    currency: 'COP',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  },
  {
    id: '3',
    name: 'Backpack',
    description: 'Water-resistant laptop backpack 40L with USB charging port',
    price: 149900,
    currency: 'COP',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },
  {
    id: '4',
    name: 'Smart Speaker',
    description: 'Voice-controlled speaker with premium sound quality',
    price: 199900,
    currency: 'COP',
    image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400',
  },
  {
    id: '5',
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical keyboard with Cherry MX switches',
    price: 299900,
    currency: 'COP',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
  },
  {
    id: '6',
    name: 'Webcam HD',
    description: '1080p webcam with built-in microphone and auto-focus',
    price: 179900,
    currency: 'COP',
    image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400',
  },
];

const DEMO_CUSTOMER_ID = '00000000-0000-0000-0000-000000000001';

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">All Products</h1>
      <p className="text-gray-500 mb-8">Choose your payment method: Credit Card or PSE</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            customerId={DEMO_CUSTOMER_ID}
          />
        ))}
      </div>
    </div>
  );
}
