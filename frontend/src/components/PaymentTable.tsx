import { Payment } from '../types';

interface PaymentTableProps {
  payments: Payment[];
}

export default function PaymentTable({ payments }: PaymentTableProps) {
  if (payments.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No payments found
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="text-left py-3 px-4 font-semibold text-gray-600">ID</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-600">Amount</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-600">Currency</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-600">Status</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-600">Method</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-600">PayU Transaction</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-600">Date</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4 font-mono text-xs text-gray-500">{p.id.slice(0, 8)}...</td>
              <td className="py-3 px-4 font-medium">{p.amount.amount}</td>
              <td className="py-3 px-4">{p.currency}</td>
              <td className="py-3 px-4">
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  p.status === 'APPROVED' ? 'bg-green-100 text-green-700' :
                  p.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                  p.status === 'DECLINED' ? 'bg-red-100 text-red-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {p.status}
                </span>
              </td>
              <td className="py-3 px-4">{p.paymentMethod}</td>
              <td className="py-3 px-4 font-mono text-xs">{p.payuTransactionId ? `${p.payuTransactionId.slice(0, 12)}...` : '-'}</td>
              <td className="py-3 px-4 text-gray-500">{new Date(p.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
