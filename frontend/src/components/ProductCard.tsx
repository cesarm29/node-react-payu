import { useState } from 'react';
import api from '../lib/api';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  image: string;
  customerId: string;
}

export default function ProductCard({ id, name, description, price, currency, image, customerId }: ProductCardProps) {
  const [loading, setLoading] = useState(false);

  const handleBuy = async (method: string) => {
    setLoading(true);
    try {
      if (method === 'PSE') {
        const { data } = await api.post('/payments/create-pse', {
          customerId,
          amount: price,
          currency,
          description: `${name} - ${description}`,
          bankCode: '1001',
        });
        if (data.redirectUrl) {
          window.location.href = data.redirectUrl;
        }
      } else {
        await api.post('/payments/create', {
          customerId,
          amount: price,
          currency,
          description: `${name} - ${description}`,
          paymentMethod: method,
        });
        window.location.href = '/success';
      }
    } catch {
      window.location.href = '/cancel';
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-1">{name}</h3>
        <p className="text-gray-500 text-sm mb-3">{description}</p>
        <p className="text-2xl font-bold text-payu-orange mb-4">
          {currency} {price.toLocaleString()}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => handleBuy('CREDIT_CARD')}
            disabled={loading}
            className="flex-1 bg-payu-orange text-white py-2 px-4 rounded-lg font-medium hover:bg-orange-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Comprar'}
          </button>
          <button
            onClick={() => handleBuy('PSE')}
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            Pagar con PSE
          </button>
        </div>
      </div>
    </div>
  );
}
