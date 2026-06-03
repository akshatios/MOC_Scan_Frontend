import React, { useState, useEffect } from 'react';
import { getBookletData } from '../../services/authService';
import ViewBookletModal from './ViewBookletModal';
import Loader from '../../components/Loader';

export default function BookletTable({ searchTerm, statusFilter }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooklet, setSelectedBooklet] = useState(null);

  useEffect(() => {
    setLoading(true);
    getBookletData({ page: 1, limit: 100 })
      .then((res) => setData(res.data || []))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = data.filter((item) => {
    const term = searchTerm?.toLowerCase() || '';
    const matchesSearch =
      item.taskName?.toLowerCase().includes(term) ||
      item.operator?.toLowerCase().includes(term) ||
      item.admin?.toLowerCase().includes(term) ||
      item.bookletCode?.toLowerCase().includes(term);
    const matchesStatus =
      statusFilter === 'All Statuses' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'approved':      return 'bg-emerald-50 text-emerald-600';
      case 'completed':     return 'bg-indigo-50 text-indigo-600';
      case 'review_needed': return 'bg-orange-50 text-orange-600';
      case 'rejected':      return 'bg-red-50 text-red-600';
      case 'pending':       return 'bg-amber-50 text-amber-600';
      default:              return 'bg-gray-50 text-gray-600';
    }
  };

  if (loading) return <Loader text="Loading booklets..." />;

  if (!filtered.length) return (
    <div className="flex justify-center items-center py-16 text-slate-400 text-sm">No booklets found.</div>
  );

  return (
    <>
      <table className="min-w-full divide-y divide-gray-100 text-left">
        <thead className="bg-gray-50/50">
          <tr className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            <th className="px-6 py-4">S.No</th>
            <th className="px-6 py-4">Booklet</th>
            <th className="px-6 py-4">Task</th>
            <th className="px-6 py-4">Admin</th>
            <th className="px-6 py-4">Operator</th>
            <th className="px-6 py-4">Pages</th>
            <th className="px-6 py-4">Format</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Deadline</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {filtered.map((item, index) => (
            <tr key={item._id} className="hover:bg-gray-50/50 transition-colors">
              <td className="px-6 py-5 text-sm text-slate-400 font-mono">{index + 1}</td>
              <td className="px-6 py-5">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <div>
                    <div className="text-sm font-semibold text-slate-700">{item.bookletCode || '—'}</div>
                    <div className="text-xs text-slate-400">{item.type?.replace('_', ' ') || '—'}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-5 text-sm text-slate-500">{item.taskName || '—'}</td>
              <td className="px-6 py-5 text-sm text-slate-500">{item.admin || '—'}</td>
              <td className="px-6 py-5 text-sm text-slate-600">{item.operator || '—'}</td>
              <td className="px-6 py-5 text-sm text-slate-500 font-medium">{item.page ?? '—'}</td>
              <td className="px-6 py-5 text-sm text-slate-500 uppercase">{item.formate || '—'}</td>
              <td className="px-6 py-5">
                <span className={`px-3 py-1 rounded-full text-[11px] font-semibold capitalize ${getStatusStyle(item.status)}`}>
                  {item.status?.replace('_', ' ') || '—'}
                </span>
              </td>
              <td className="px-6 py-5 text-sm text-slate-400">
                {item.deadline ? new Date(item.deadline).toLocaleDateString() : '—'}
              </td>
              <td className="px-6 py-5">
                <button
                  onClick={() => setSelectedBooklet(item)}
                  disabled={item.status !== 'completed'}
                  className={`p-1.5 rounded-lg transition-all ${
                    item.status === 'completed'
                      ? 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
                      : 'text-slate-200 cursor-not-allowed'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ViewBookletModal
        isOpen={!!selectedBooklet}
        onClose={() => setSelectedBooklet(null)}
        booklet={selectedBooklet}
      />
    </>
  );
}
