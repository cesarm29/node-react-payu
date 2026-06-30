import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const featuredProducts = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling bluetooth headphones',
    price: 249900,
    currency: 'COP',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Fitness tracker with heart rate monitor',
    price: 399900,
    currency: 'COP',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  },
  {
    id: '3',
    name: 'Backpack',
    description: 'Water-resistant laptop backpack 40L',
    price: 149900,
    currency: 'COP',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },
];

const DEMO_CUSTOMER_ID = '00000000-0000-0000-0000-000000000001';

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-payu-orange to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to PayU Store</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Secure payments powered by PayU LATAM
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-payu-orange font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              customerId={DEMO_CUSTOMER_ID}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
