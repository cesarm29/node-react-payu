import { Link } from 'react-router-dom';

export default function SuccessPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="bg-white rounded-2xl shadow-lg p-12">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Payment Successful!</h1>
        <p className="text-gray-500 mb-8">
          Your transaction has been processed successfully. Thank you for your purchase!
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/products"
            className="bg-payu-orange text-white font-medium py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            to="/dashboard"
            className="bg-gray-100 text-gray-700 font-medium py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors"
          >
            View Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
