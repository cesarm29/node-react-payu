import { Link } from 'react-router-dom';

export default function CancelPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="bg-white rounded-2xl shadow-lg p-12">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Payment Cancelled</h1>
        <p className="text-gray-500 mb-8">
          Your transaction was cancelled or could not be processed. Please try again.
        </p>
        <Link
          to="/products"
          className="bg-payu-orange text-white font-medium py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors"
        >
          Try Again
        </Link>
      </div>
    </div>
  );
}
