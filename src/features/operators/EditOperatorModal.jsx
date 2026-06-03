import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function EditOperatorModal({ isOpen, onClose, operator }) {
  const [admins, setAdmins] = useState([]);
  const [form, setForm] = useState({ name: '', assignedadmin: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    api.get('/admin/getall', { params: { start: 0, limit: 100 } })
      .then((res) => setAdmins(res.data.AdminList))
      .catch(() => setAdmins([]));
  }, [isOpen]);

  useEffect(() => {
    if (operator) {
      setForm({ name: operator.name ?? '', assignedadmin: operator.assignedadmin ?? '', email: operator.email ?? '', password: '', confirmPassword: '' });
    }
  }, [operator]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validatePassword = (pwd) => /^(?=.*[a-zA-Z]).{6,}$/.test(pwd);

  const handleSubmit = async () => {
    const { name, assignedadmin, password, confirmPassword } = form;
    if (!name || !assignedadmin) return toast.error('All fields are required.');
    if (password && !validatePassword(password))
      return toast.error('Password must be at least 6 characters and contain at least one letter.');
    if (password && password !== confirmPassword) return toast.error('Passwords do not match.');

    const hasChanged = name !== (operator.name ?? '') || assignedadmin !== (operator.assignedadmin ?? '') || password !== '';
    if (!hasChanged) return toast.error('Please make at least one change before saving.');

    try {
      setLoading(true);
      const payload = { name, assignedadmin };
      if (password) payload.password = password;
      await api.put(`/operator/edit/${operator._id}`, payload);
      toast.success('Operator updated successfully!');
      onClose();
    } catch (err) {
      const d = err?.response?.data;
      const msg = d?.message || d?.error || d?.msg || (typeof d?.detail === 'string' ? d.detail : d?.detail?.msg) || 'Failed to update operator.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-[560px] rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-8 py-6">
          <h2 className="text-xl font-bold text-slate-800">Edit Operator</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-8 pb-8 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Full Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter full name" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Assigned Admin</label>
              <div className="relative">
                <select name="assignedadmin" value={form.assignedadmin} onChange={handleChange} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all">
                  <option value="">Select admin</option>
                  {admins.map((admin) => (
                    <option key={admin._id} value={admin.name}>{admin.name}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-slate-700">Email Address</label>
            <div className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500 select-none">
              {form.email}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">New Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Leave blank to keep current" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Confirm Password</label>
              <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm new password" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
            </div>
          </div>

          <button onClick={handleSubmit} disabled={loading} className="w-full mt-4 bg-[#3d5af1] hover:bg-[#3249d6] disabled:opacity-60 text-white font-bold py-3 rounded-lg shadow-lg shadow-indigo-200 transition-all active:scale-[0.98]">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
