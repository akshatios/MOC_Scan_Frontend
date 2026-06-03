import React from 'react';

export default function ProductivityTable({ operators = [] }) {
  const getPerfStyle = (rate) => {
    if (rate >= 75) return 'bg-emerald-50 text-emerald-600';
    if (rate >= 50) return 'bg-indigo-50 text-indigo-600';
    if (rate >= 25) return 'bg-orange-50 text-orange-600';
    return 'bg-red-50 text-red-600';
  };

  const getPerfLabel = (rate) => {
    if (rate >= 75) return 'Top';
    if (rate >= 50) return 'Good';
    if (rate >= 25) return 'Average';
    return 'Needs Attention';
  };

  return (
    <table className="min-w-full text-left">
      <thead className="bg-gray-50/50">
        <tr className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
          <th className="px-6 py-4">S.No</th>
          <th className="px-6 py-4">Operator</th>
          <th className="px-6 py-4 text-center">Total Tasks</th>
          <th className="px-6 py-4 text-center">Completed</th>
          <th className="px-6 py-4 text-center">Pending</th>
          <th className="px-6 py-4 text-center">Completion Rate</th>
          <th className="px-6 py-4 text-center">Performance</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-50">
        {operators.map((op, idx) => (
          <tr key={op._id} className="hover:bg-gray-50/50 transition-colors">
            <td className="px-6 py-5 text-sm text-slate-400 font-medium">{idx + 1}</td>
            <td className="px-6 py-5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-xs font-bold text-indigo-600 uppercase">
                {op.name?.[0]}
              </div>
              <div>
                <span className="text-sm font-semibold text-slate-700">{op.name}</span>
                <p className="text-xs text-slate-400">{op.email}</p>
              </div>
            </td>
            <td className="px-6 py-5 text-sm text-slate-600 text-center font-medium">{op.total_tasks}</td>
            <td className="px-6 py-5 text-sm text-slate-600 text-center font-medium">{op.completed}</td>
            <td className="px-6 py-5 text-sm text-slate-600 text-center font-medium">{op.pending}</td>
            <td className="px-6 py-5 text-sm text-slate-600 text-center font-bold">{op.completion_rate}%</td>
            <td className="px-6 py-5 text-center">
              <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase ${getPerfStyle(op.completion_rate)}`}>
                {getPerfLabel(op.completion_rate)}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
