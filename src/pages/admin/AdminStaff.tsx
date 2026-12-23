import React, { useState } from 'react';
import { Plus, UserCheck, Shield, Trash2, X } from 'lucide-react';
import { AdminUser, StaffRole } from '../../types';

interface AdminStaffProps {
  staffList: AdminUser[];
  onSaveStaff: (user: AdminUser) => void;
  onDeleteStaff: (id: string) => void;
}

export const AdminStaff: React.FC<AdminStaffProps> = ({
  staffList,
  onSaveStaff,
  onDeleteStaff
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<StaffRole>('Order Manager');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: AdminUser = {
      id: `staff-${Date.now()}`,
      fullName,
      email,
      role,
      isActive: true,
      lastLogin: new Date().toISOString()
    };
    onSaveStaff(newUser);
    setIsAdding(false);
    setFullName('');
    setEmail('');
  };

  const roles: StaffRole[] = [
    'Owner',
    'Administrator',
    'Order Manager',
    'Product Manager',
    'Customer Support',
    'Analyst'
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Staff & User Access Control
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage admin users, team permissions, and role-based operational access.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Staff Member</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] border-b">
            <tr>
              <th className="py-3 px-4">Staff Member</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Last Activity</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            {staffList.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/70">
                <td className="py-3 px-4">
                  <span className="font-bold text-gray-900 block">{user.fullName}</span>
                  <span className="text-[10px] text-gray-400 font-mono">{user.email}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="bg-[#075C43]/10 text-[#075C43] font-bold px-2.5 py-1 rounded-md text-[11px]">
                    {user.role}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      user.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {user.isActive ? 'Active' : 'Suspended'}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-500 text-[11px]">
                  {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                </td>
                <td className="py-3 px-4 text-right">
                  {user.role !== 'Owner' && (
                    <button
                      onClick={() => onDeleteStaff(user.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                      title="Remove staff"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-black text-[#063D31]">Add Team Member</h3>
              <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Asad Rehman"
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="asad@smartasani.pk"
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Operational Role *</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full px-3 py-2 border rounded-xl font-bold focus:outline-none focus:border-[#FF4B20]"
                >
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold rounded-xl shadow-xs"
                >
                  Save Staff User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
