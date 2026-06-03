import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const ALL_PERMISSIONS = ['all', 'read', 'write', 'delete', 'read & edit', 'read & delete'];

export default function EditAdminModal({ isOpen, onClose, admin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!isOpen || !admin?._id) return;
    setFetching(true);
    const token = localStorage.getItem('token');
    api.get(`/admin/getid/${admin._id}`, { headers: { token } })
      .then((res) => {
        const d = res.data;
        setForm({ name: d.name ?? '', email: d.email ?? '', password: '', confirmPassword: '' });
        setSelectedPermissions((d.permissions ?? []).map((p) => p.toLowerCase()));
      })
      .catch(() => {
        setForm({ name: admin.name ?? '', email: admin.email ?? '', password: '', confirmPassword: '' });
        setSelectedPermissions([]);
      })
      .finally(() => setFetching(false));
  }, [isOpen, admin]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const togglePermission = (perm) => {
    setSelectedPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  const validatePassword = (pwd) => /^(?=.*[a-zA-Z]).{6,}$/.test(pwd);

  const handleSubmit = async () => {
    const { name, password, confirmPassword } = form;
    if (!name) return toast.error('Name is required.');
    if (password && !validatePassword(password))
      return toast.error('Password must be at least 6 characters and contain at least one letter.');
    if (password && password !== confirmPassword) return toast.error('Passwords do not match.');
    if (selectedPermissions.length === 0) return toast.error('Select at least one permission.');

    try {
      setLoading(true);
      const payload = { name, permissions: selectedPermissions };
      if (password) payload.password = password;
      const token = localStorage.getItem('token');
      await api.put(`/admin/edit/${admin._id}`, payload, { headers: { token } });
      toast.success('Admin updated successfully!');
      onClose();
    } catch (err) {
      const d = err?.response?.data;
      const msg = d?.message || d?.error || d?.msg || (typeof d?.detail === 'string' ? d.detail : d?.detail?.msg) || 'Failed to update admin.';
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
          <h2 className="text-xl font-bold text-slate-800">Edit Admin</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="px-8 pb-8 space-y-5">
          {fetching ? (
            <div className="py-8 text-center text-sm text-slate-400">Loading...</div>
          ) : (
            <>
          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-slate-700">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-slate-700">Email Address</label>
            <div className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500 select-none">
              {form.email}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-bold text-slate-700">Permissions</label>
            <div className="flex flex-wrap gap-2">
              {ALL_PERMISSIONS.map((perm) => (
                <button
                  key={perm}
                  type="button"
                  onClick={() => togglePermission(perm)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    selectedPermissions.includes(perm)
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-400'
                  }`}
                >
                  {perm}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">New Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Leave blank to keep current"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[13px] font-bold text-slate-700">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm new password"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-4 bg-[#3d5af1] hover:bg-[#3249d6] disabled:opacity-60 text-white font-bold py-3 rounded-lg shadow-lg shadow-indigo-200 transition-all active:scale-[0.98]"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
