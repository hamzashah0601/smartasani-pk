import React, { useState } from 'react';
import { Banknote, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { CODReconciliationRecord } from '../../types';
import { formatPKR } from '../../utils/ecommerce';

interface AdminCODProps {
  reconciliations: CODReconciliationRecord[];
  onUpdateStatus: (id: string, status: CODReconciliationRecord['status']) => void;
}

export const AdminCOD: React.FC<AdminCODProps> = ({ reconciliations, onUpdateStatus }) => {
  const totalCollected = reconciliations.reduce((sum, r) => sum + r.totalCollected, 0);
  const totalRemitted = reconciliations
    .filter((r) => r.status === 'Reconciled')
    .reduce((sum, r) => sum + r.netRemitted, 0);
  const totalPending = reconciliations
    .filter((r) => r.status === 'Pending Remittance')
    .reduce((sum, r) => sum + r.netRemitted, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            COD Reconciliation & Courier Remittance
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Audit cash collected at customer doorsteps against TCS & Leopards bank remittances.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-1">
          <span className="text-xs font-bold text-gray-500">Total COD Collected</span>
          <div className="text-2xl font-black text-[#063D31]">{formatPKR(totalCollected)}</div>
          <p className="text-[11px] text-gray-400">Total cash handed over to riders</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-1">
          <span className="text-xs font-bold text-gray-500">Bank Remitted Cash</span>
          <div className="text-2xl font-black text-emerald-700">{formatPKR(totalRemitted)}</div>
          <p className="text-[11px] text-emerald-600 font-semibold">Cleared into bank account</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-1">
          <span className="text-xs font-bold text-gray-500">Pending Courier Remittance</span>
          <div className="text-2xl font-black text-[#FF4B20]">{formatPKR(totalPending)}</div>
          <p className="text-[11px] text-gray-400">Awaiting next weekly settlement batch</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
            Courier Settlement Batches
          </h3>
        </div>
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] border-b">
            <tr>
              <th className="py-3 px-4">Courier Partner</th>
              <th className="py-3 px-4">Batch Number</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Gross Collected</th>
              <th className="py-3 px-4">Courier Fee</th>
              <th className="py-3 px-4">Net Remitted</th>
              <th className="py-3 px-4">Reconciliation Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            {reconciliations.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50/70">
                <td className="py-3 px-4 font-bold text-gray-800">{r.courierName}</td>
                <td className="py-3 px-4 font-mono text-gray-600">{r.batchNumber}</td>
                <td className="py-3 px-4 text-gray-500">{r.date}</td>
                <td className="py-3 px-4 font-bold text-gray-900">{formatPKR(r.totalCollected)}</td>
                <td className="py-3 px-4 text-red-500 font-medium">-{formatPKR(r.courierFee)}</td>
                <td className="py-3 px-4 font-black text-[#075C43]">{formatPKR(r.netRemitted)}</td>
                <td className="py-3 px-4">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      r.status === 'Reconciled'
                        ? 'bg-emerald-100 text-[#075C43]'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  {r.status !== 'Reconciled' && (
                    <button
                      onClick={() => onUpdateStatus(r.id, 'Reconciled')}
                      className="px-2.5 py-1 bg-[#075C43] hover:bg-[#063D31] text-white text-[11px] font-bold rounded-lg cursor-pointer"
                    >
                      Mark Cleared
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
