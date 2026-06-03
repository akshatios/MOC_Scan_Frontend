import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import Loader from '../../components/Loader';

export default function UserTable({ searchTerm = "", onEdit, onDelete , permissions}) {
  const [operators, setOperators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpenMenuId(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    api.get('/operator/getAllOperator')
      .then((res) => {
        const d = res.data;
        const list = d.UserList ?? d.userList ?? d.users ?? d.data ?? d;
        setOperators(Array.isArray(list) ? list : []);
      })
      .catch(() => setOperators([]))
      .finally(() => setLoading(false));
  }, []);

  const filteredData = operators.filter((op) =>
    op.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    op.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status) => {
    switch (status) {
      case 'active': return 'bg-emerald-50 text-emerald-600';
      case 'busy': return 'bg-orange-50 text-orange-600';
      case 'offline': return 'bg-gray-100 text-gray-500';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  const getInitials = (name = '') =>
    name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  if (loading) return <Loader />;

  return (
    <table className="min-w-full divide-y divide-gray-100 text-left">
      <thead className="bg-gray-50/50">
        <tr className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
          <th className="px-6 py-4">S.No</th>
          <th className="px-6 py-4">Operator</th>
          <th className="px-6 py-4">Assigned Admin</th>
          <th className="px-6 py-4">Created At</th>
          <th className="px-6 py-4">Updated At</th>
          <th className="px-6 py-4">Status</th>
          <th className='px-6 py-4'>Created By</th>
          <th className="px-6 py-4">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-50">
        {filteredData.length === 0 ? (
          <tr><td colSpan={6} className="px-6 py-8 text-sm text-center text-slate-400">No operators found.</td></tr>
        ) : (
          filteredData.map((op, idx) => (
            <tr key={op._id} className="hover:bg-gray-50/50 transition-colors">
              <td className="px-6 py-4 text-sm text-slate-400 font-medium">{idx + 1}</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-medium text-sm">
                    {getInitials(op.name)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-700">{op.name}</div>
                    <div className="text-xs text-slate-400">{op.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">{op.assignedadmin ?? '—'}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{op.createdAt ? new Date(op.createdAt).toLocaleDateString() : '—'}</td>
              <td className="px-6 py-4 text-xs text-slate-500">{op.updatedAt ? new Date(op.updatedAt).toLocaleDateString() : '—'}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(op.status)}`}>
                  {op.status ?? 'active'}
                </span>
              </td>
              <td className="px-6 py-4">
                <span> {op.createdBy}</span>
              </td>
              <td className="px-6 py-4"> 
                <div className="relative inline-block" ref={openMenuId === op._id ? menuRef : null}>
                  <button
                    onClick={() => setOpenMenuId(openMenuId === op._id ? null : op._id)}
                    className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                    </svg>
                  </button>
                  {openMenuId === op._id && (
                    <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-100 rounded-lg shadow-lg z-10">
                      {permissions.includes("PUT")&&<button
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-gray-50 flex items-center gap-2"
                        onClick={() => { setOpenMenuId(null); onEdit(op); }}
                      >
                        <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                        Edit
                      </button>}
                      {permissions.includes("DELETE")&&<button
                        className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2"
                        onClick={() => { setOpenMenuId(null); onDelete(op); }}
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete
                      </button>}
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}