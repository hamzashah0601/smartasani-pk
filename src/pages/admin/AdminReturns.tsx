import React, { useState } from 'react';
import { RotateCcw, CheckCircle, XCircle, Clock, Truck } from 'lucide-react';
import { ReturnRequest } from '../../types';

interface AdminReturnsProps {
  returns: ReturnRequest[];
  onSaveReturn: (req: ReturnRequest) => void;
}

export const AdminReturns: React.FC<AdminReturnsProps> = ({ returns, onSaveReturn }) => {
  const [selectedReq, setSelectedReq] = useState<ReturnRequest | null>(null);
  const [newStatus, setNewStatus] = useState<ReturnRequest['status']>('Pending Review');
  const [adminNotes, setAdminNotes] = useState('');

  const handleOpenEdit = (r: ReturnRequest) => {
    setSelectedReq(r);
    setNewStatus(r.status);
    setAdminNotes(r.adminNotes || '');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReq) return;
    onSaveReturn({
      ...selectedReq,
      status: newStatus,
      adminNotes
    });
    setSelectedReq(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            7-Day Returns & Replacement Claims
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Process warranty replacements, defect inspections, and return courier pickups.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] border-b">
            <tr>
              <th className="py-3 px-4">Claim ID</th>
              <th className="py-3 px-4">Order #</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Product</th>
              <th className="py-3 px-4">Reason for Claim</th>
              <th className="py-3 px-4">Claim Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            {returns.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50/70">
                <td className="py-3 px-4 font-mono font-bold text-gray-700">{r.id}</td>
                <td className="py-3 px-4 font-mono font-black text-[#063D31]">{r.orderNumber}</td>
                <td className="py-3 px-4">
                  <span className="font-bold text-gray-900 block">{r.customerName}</span>
                  <span className="text-[10px] text-gray-400 font-mono">{r.customerPhone}</span>
                </td>
                <td className="py-3 px-4 text-gray-700 font-semibold">{r.productName}</td>
                <td className="py-3 px-4 text-gray-600 max-w-xs">{r.reason}</td>
                <td className="py-3 px-4">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      r.status === 'Replacement Dispatched' || r.status === 'Refund Completed'
                        ? 'bg-emerald-100 text-[#075C43]'
                        : r.status === 'Rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => handleOpenEdit(r)}
                    className="px-3 py-1 bg-white border border-gray-200 hover:border-[#FF4B20] text-gray-700 hover:text-[#FF4B20] text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedReq && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-black text-[#063D31]">Update Claim #{selectedReq.id}</h3>
            <p className="text-xs text-gray-600">{selectedReq.productName} • {selectedReq.customerName}</p>

            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Claim Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as any)}
                  className="w-full px-3 py-2 border rounded-xl font-bold focus:outline-none focus:border-[#FF4B20]"
                >
                  <option value="Pending Review">Pending Review</option>
                  <option value="Approved - Return Label Issued">Approved - Return Label Issued</option>
                  <option value="Item Received">Item Received</option>
                  <option value="Replacement Dispatched">Replacement Dispatched</option>
                  <option value="Refund Completed">Refund Completed</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Operational Notes & Courier Tracking</label>
                <textarea
                  rows={3}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="e.g. Dispatched replacement unit via TCS tracking 98124991"
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setSelectedReq(null)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold rounded-xl shadow-xs"
                >
                  Save Claim
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
