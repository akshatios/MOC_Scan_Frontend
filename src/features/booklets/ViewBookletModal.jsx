import React, { useState } from 'react';

export default function ViewBookletModal({ isOpen, onClose, booklet }) {
  const [currentPage, setCurrentPage] = useState(1);
  if (!isOpen || !booklet) return null;
  const totalPages = booklet.page || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-[1100px] h-[90vh] rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-slate-800">{booklet.bookletCode || booklet.taskName}</h2>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                booklet.status === 'approved'      ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                booklet.status === 'completed'     ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                booklet.status === 'rejected'      ? 'bg-red-50 text-red-500 border-red-100' :
                booklet.status === 'pending'       ? 'bg-amber-50 text-amber-600 border-amber-100' :
                'bg-orange-50 text-orange-500 border-orange-100'
              }`}>{booklet.status?.replace('_', ' ')}</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{booklet.taskName}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden bg-slate-50">
          
          {/* Left: Document Preview */}
          <div className="flex-1 p-8 flex flex-col items-center overflow-y-auto">
             <div className="w-full max-w-2xl bg-white aspect-[3/4] rounded shadow-sm border border-slate-200 p-12 relative">
                <span className="absolute top-4 left-6 text-[10px] text-slate-300 font-mono italic">Page {currentPage} of {totalPages}</span>
                {/* Simulated Document Content */}
                <div className="space-y-4 opacity-10">
                    <div className="h-2 w-1/3 bg-slate-400 rounded"></div>
                    <div className="h-4 w-full bg-slate-300 rounded"></div>
                    <div className="h-24 w-full bg-slate-100 rounded"></div>
                    <div className="h-4 w-5/6 bg-slate-300 rounded"></div>
                    <div className="h-4 w-full bg-slate-300 rounded"></div>
                    <div className="h-32 w-full bg-slate-100 rounded"></div>
                </div>
             </div>

             {/* Footer Controls for Preview */}
             <div className="mt-6 bg-white border border-slate-200 rounded-lg px-4 py-2 flex items-center gap-6 shadow-sm">
                <div className="flex items-center gap-2">
                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <span className="text-xs font-bold text-slate-600">Page {currentPage} / {totalPages}</span>
                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
                <div className="h-4 w-[1px] bg-slate-200"></div>
                <div className="flex items-center gap-3">
                    <button className="text-slate-400 hover:text-slate-600"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg></button>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">100%</span>
                    <button className="text-slate-400 hover:text-slate-600"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" /></svg></button>
                    <button className="text-slate-400 hover:text-slate-600 ml-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg></button>
                </div>
             </div>
          </div>

          {/* Right: Data Sidebar */}
          <div className="w-[380px] bg-white border-l border-slate-100 overflow-y-auto p-6 space-y-8">
            
            {/* Booklet Details */}
            <section>
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4">Booklet Details</h3>
                <div className="space-y-3">
                    <div className="flex items-start gap-3 text-[13px]">
                        <svg className="w-4 h-4 text-slate-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        <span className="text-slate-500">Admin: <span className="font-bold text-slate-700">{booklet.admin || '—'}</span></span>
                    </div>
                    <div className="flex items-start gap-3 text-[13px]">
                        <svg className="w-4 h-4 text-slate-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        <span className="text-slate-500">Operator: <span className="font-bold text-slate-700">{booklet.operator || '—'}</span></span>
                    </div>
                    <div className="flex items-start gap-3 text-[13px]">
                        <svg className="w-4 h-4 text-slate-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                        <span className="text-slate-500">Task: <span className="font-bold text-slate-700">{booklet.taskName || '—'}</span></span>
                    </div>
                    <div className="flex items-start gap-3 text-[13px]">
                        <svg className="w-4 h-4 text-slate-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                        <span className="text-slate-500">Pages: <span className="font-bold text-slate-700">{booklet.page ?? '—'}</span></span>
                    </div>
                    <div className="flex items-start gap-3 text-[13px]">
                        <svg className="w-4 h-4 text-slate-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <span className="text-slate-500">Deadline: <span className="font-bold text-slate-700">{booklet.deadline ? new Date(booklet.deadline).toLocaleDateString() : '—'}</span></span>
                    </div>
                </div>
            </section>

            {/* Pages Grid */}
            <section>
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4">Pages</h3>
                <div className="grid grid-cols-4 gap-2">
                    {Array.from({ length: booklet.page || 0 }, (_, i) => i + 1).map((p) => (
                        <div 
                            key={p} 
                            onClick={() => setCurrentPage(p)}
                            className={`h-12 rounded border flex items-center justify-center text-[11px] font-bold cursor-pointer transition-all ${
                                p === currentPage ? 'bg-indigo-50 border-indigo-200 text-indigo-600 ring-1 ring-indigo-600' : 'bg-slate-50 border-slate-100 text-slate-400 hover:bg-slate-100'
                            }`}
                        >
                            {p}
                        </div>
                    ))}
                </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}