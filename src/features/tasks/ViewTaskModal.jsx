export default function ViewTaskModal({ isOpen, task, onClose }) {
  if (!isOpen || !task) return null;

  const deadline = task.deadline
    ? new Date(task.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : '—';

  const booklets = task.booklets || task.bookletList || task.bookletData || [];

  const taskStatusStyle = (s) => {
    switch (s) {
      case 'completed':   return 'bg-emerald-50 text-emerald-700';
      case 'in_progress': return 'bg-blue-50 text-blue-700';
      case 'published':   return 'bg-cyan-50 text-cyan-700';
      case 'pending':     return 'bg-amber-50 text-amber-700';
      default:            return 'bg-gray-100 text-gray-600';
    }
  };

  const bookletStatusStyle = (s) => {
    switch (s) {
      case 'approved':      return 'bg-emerald-50 text-emerald-700';
      case 'completed':     return 'bg-blue-50 text-blue-700';
      case 'review_needed': return 'bg-amber-50 text-amber-700';
      case 'rejected':      return 'bg-red-50 text-red-700';
      case 'pending':       return 'bg-gray-100 text-gray-600';
      case 'processing':    return 'bg-blue-50 text-blue-600';
      default:              return 'bg-gray-100 text-gray-600';
    }
  };  

  const Field = ({ label, value }) => (
    <div>
      <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium mb-0.5">{label}</p>
      <p className="text-[13px] font-medium text-slate-700">{value ?? '—'}</p>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
      <div className="bg-white w-full max-w-[560px] rounded-xl border border-gray-100 overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2.5 text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="text-[15px] font-medium text-slate-800">Task details</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1">
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto divide-y divide-gray-100">

          {/* Section 1 — Name, Description, Status, Deadline */}
          <div className="px-6 py-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium mb-1">Task name</p>
                <p className="text-[16px] font-medium text-slate-800 truncate">
                  {task.taskName || task.task_name || '—'}
                </p>
              </div>
              <span className={`mt-1 shrink-0 px-3 py-1 rounded-full text-xs font-medium capitalize ${taskStatusStyle(task.status)}`}>
                {task.status?.replace('_', ' ') || '—'}
              </span>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium mb-1">Description</p>
              <p className="text-[13px] text-slate-500 leading-relaxed">{task.description || '—'}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg px-3 py-2.5">
                <p className="text-[11px] text-slate-400 mb-0.5">Deadline</p>
                <p className="text-[13px] font-medium text-slate-700">{deadline}</p>
              </div>
              <div className="bg-slate-50 rounded-lg px-3 py-2.5">
                <p className="text-[11px] text-slate-400 mb-0.5">Assignee</p>
                <p className="text-[13px] font-medium text-slate-700">{task.operator || '—'}</p>
              </div>
            </div>
          </div>

          {/* Section 2 — Subject Info */}
          <div className="px-6 py-5">
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium mb-3">Subject info</p>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Subject code" value={task.bookletCode || task.booklet_code} />
              <Field label="No. of pages"  value={task.noOfbooklet ?? task.page} />
              <Field label="Class code"    value={task.classCode} />
            </div>
          </div>

          {/* Section 3 — Scan Settings */}
          <div className="px-6 py-5">
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium mb-3">Scan settings</p>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Format"     value={task.formate} />
              <Field label="Save as"    value={task.save} />
              <Field label="Doc type"   value={task.type?.replace('_', ' ')} />
              <Field label="Resolution" value={task.resolution} />
              <Field label="Color mode" value={task.color_mode ?? task.colorMode} />
              <Field label="Bit size"   value={task.bit_size ?? task.bitDepth ?? task.bitSize} />
              <Field label="Crop"   value={task.crop   === true ? 'Yes' : task.crop   === false ? 'No' : task.crop} />
              <Field label="Deskew" value={task.deskew === true ? 'Yes' : task.deskew === false ? 'No' : task.deskew} />
            </div>
          </div>

          {/* Section 4 — Booklets */}
          <div className="px-6 py-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Booklets</p>
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                {booklets.length}
              </span>
            </div>
            {booklets.length === 0 ? (
              <p className="text-[13px] text-slate-400">No booklets found for this task.</p>
            ) : (
              <div className="flex flex-col gap-1.5 max-h-[160px] overflow-y-auto pr-0.5">
                {booklets.map((b, i) => (
                  <div key={b._id || i}
                    className="flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75"
                          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <span className="text-[13px] font-medium text-slate-700">
                        {b.bookletCode || b.barCode || b.barcode || b.booklet_code || '—'}
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium capitalize ${bookletStatusStyle(b.status)}`}>
                      {b.status?.replace('_', ' ') || '—'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
          <button onClick={onClose}
            className="px-5 py-2 text-[13px] font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
            Close
          </button>
        </div>

      </div>
    </div>
  );
}