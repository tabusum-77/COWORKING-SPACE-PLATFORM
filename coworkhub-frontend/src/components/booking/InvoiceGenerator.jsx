import React from 'react';

export default function InvoiceGenerator({ booking }) {
  if (!booking) return null;

  const days = Math.max(1, Math.ceil((new Date(booking.endDate) - new Date(booking.startDate)) / (1000 * 60 * 60 * 24)) + 1);
  const seats = booking.seats || 1;
  const subtotal = parseFloat(booking.totalPrice) || 0;
  const gst = (subtotal * 0.18).toFixed(2);
  const serviceCharge = (subtotal * 0.02).toFixed(2);

  return (
    <div className="max-w-2xl mx-auto p-10 bg-white text-gray-900 print:p-6 font-sans">
      {/* Header */}
      <div className="flex justify-between items-start border-b-2 border-gray-900 pb-6 mb-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-gray-900">Alpha SpaceX</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500 mt-1">WORK. CONNECT. GROW.</p>
        </div>
        <div className="text-right">
          <h2 className="text-xl font-black text-gray-900">INVOICE</h2>
          <p className="text-xs font-bold text-gray-600 mt-1">#INV-{String(booking.id).padStart(5, '0')}</p>
          <p className="text-[10px] text-gray-500 mt-0.5">
            Issued: {booking.createdAt ? new Date(booking.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A'}
          </p>
        </div>
      </div>

      {/* Bill To */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">Bill To</p>
          <p className="text-sm font-bold text-gray-900">{booking.userFirstName} {booking.userLastName}</p>
          <p className="text-xs text-gray-600">{booking.userEmail}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500 mb-1">Workspace</p>
          <p className="text-sm font-bold text-gray-900">{booking.workspaceName}</p>
          <p className="text-xs text-gray-600">{booking.workspaceAddress}, {booking.workspaceCity}</p>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full border-collapse mb-6">
        <thead>
          <tr className="border-b-2 border-gray-300 text-[10px] font-extrabold uppercase tracking-wider text-gray-600">
            <th className="text-left py-3">Description</th>
            <th className="text-center py-3">Qty</th>
            <th className="text-right py-3">Unit Price</th>
            <th className="text-right py-3">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-100">
            <td className="py-4 text-xs font-semibold">
              <span className="font-bold text-gray-900">{booking.workspaceName}</span>
              <br />
              <span className="text-gray-500 text-[10px]">{booking.startDate} to {booking.endDate} ({days} day{days > 1 ? 's' : ''})</span>
            </td>
            <td className="py-4 text-xs text-center font-bold text-gray-700">{seats}</td>
            <td className="py-4 text-xs text-right font-bold text-gray-700">₹{(subtotal / days / seats).toFixed(2)}</td>
            <td className="py-4 text-xs text-right font-extrabold text-gray-900">₹{subtotal.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end">
        <div className="w-64">
          <div className="flex justify-between py-2 text-xs font-semibold text-gray-600">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 text-xs font-semibold text-gray-500 border-b border-gray-100">
            <span>GST (18%)</span>
            <span>₹{gst}</span>
          </div>
          <div className="flex justify-between py-2 text-xs font-semibold text-gray-500 border-b border-gray-100">
            <span>Service Charge (2%)</span>
            <span>₹{serviceCharge}</span>
          </div>
          <div className="flex justify-between py-3 text-sm font-black text-gray-900 border-t-2 border-gray-900 mt-1">
            <span>Grand Total</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Payment Status */}
      <div className="mt-6 flex items-center gap-2">
        <span className="text-[10px] uppercase font-extrabold tracking-wider text-gray-500">Payment Status:</span>
        <span className={`px-2.5 py-1 text-[10px] font-extrabold uppercase rounded ${
          booking.paymentStatus === 'PAID' ? 'bg-green-100 text-green-700' :
          booking.paymentStatus === 'REFUNDED' ? 'bg-blue-100 text-blue-700' :
          'bg-amber-100 text-amber-700'
        }`}>
          {booking.paymentStatus}
        </span>
      </div>

      {/* Footer */}
      <div className="mt-10 pt-6 border-t border-gray-200 text-center">
        <p className="text-xs font-bold text-gray-500">Thank you for choosing Alpha SpaceX!</p>
        <p className="text-[10px] text-gray-400 mt-1">support@alphaspacex.com • +91 99999 99999</p>
      </div>
    </div>
  );
}
