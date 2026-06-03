import { useState, useEffect, useRef } from 'react';
import { getAllTasks, deleteTask, getTaskById } from '../../services/authService';
import EditTaskModal from './EditTaskModal';
import DeleteTaskModal from './DeleteTaskModal';
import ViewTaskModal from './ViewTaskModal';
import Loader from '../../components/Loader';

const LIMIT = 10;

export default function TaskTable({ searchTerm }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [editTask, setEditTask] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [viewTask, setViewTask] = useState(null);
  const [viewLoading, setViewLoading] = useState(false);
  const menuRef = useRef(null);

  const permissions = JSON.parse(localStorage.getItem('permissions')) || [];

  const fetchTasks = (p = page) => {
    setLoading(true);
    getAllTasks({ page: p, limit: LIMIT })
      .then((res) => {
        setTasks(res.data || []);
        const total = res.totalPages ?? res.pagination?.totalPages ?? Math.ceil((res.total ?? res.totalCount ?? 0) / LIMIT);
        setTotalPages(total || 1);
      })
      .catch(() => setTasks([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchTasks(page); }, [page]);

  useEffect(() => { setPage(1); }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpenMenuId(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = tasks.filter((t) => {
    const term = searchTerm?.toLowerCase() || '';
    return (
      t.taskName?.toLowerCase().includes(term) ||
      t._id?.includes(term)
    );
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'completed':   return 'bg-emerald-50 text-emerald-600';
      case 'in_progress': return 'bg-blue-50 text-blue-600';
      case 'published':   return 'bg-cyan-50 text-cyan-600';
      case 'pending':     return 'bg-amber-50 text-amber-600';
      default:            return 'bg-gray-50 text-gray-600';
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleteLoading(true);
      await deleteTask(deleteTarget._id);
      setDeleteTarget(null);
      fetchTasks(page);
    } catch {
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) return <Loader text="Loading tasks..." />;

  if (!filtered.length) return (
    <div className="flex justify-center items-center py-16 text-slate-400 text-sm">No tasks found.</div>
  );

  return (
    <>
      <table className="min-w-full divide-y divide-gray-100 text-left">
        <thead className="bg-gray-50/50">
          <tr className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            <th className="px-6 py-4">S.No</th>
            <th className="px-6 py-4">Task</th>
            <th className="px-6 py-4">Doc Type</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Created At</th>
            <th className="px-6 py-4">Deadline</th>
            <th className="px-6 py-4">Booklet Code</th>
            <th className='px-6 py-4'>Assignees</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {filtered.map((task, idx) => {
            const createdAt = task.createdAt ? new Date(task.createdAt).toLocaleDateString() : '—';
            const deadline = task.deadline ? new Date(task.deadline).toLocaleDateString() : '—';

            return (
              <tr key={task._id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-5 text-sm text-slate-400 font-medium">{idx + 1}</td>
                <td className="px-6 py-5">
                  <span className="text-sm font-semibold text-slate-700">{task.taskName}</span>
                </td>
                <td className="px-6 py-5 text-sm text-slate-500 capitalize">{task.type?.replace('_', ' ') || '—'}</td>
                <td className="px-6 py-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(task.status)}`}>
                    {task.status?.replace('_', ' ') || '—'}
                  </span>
                </td>
                <td className="px-6 py-5 text-sm text-slate-500">{createdAt}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {deadline}
                  </div>
                </td>
                <td className="px-6 py-5 text-sm text-slate-600">{task.bookletCode || '—'}</td>
                <td className="px-6 py-5 text-sm text-slate-600 capitalize">{task.operator || '—'}</td>
                <td className="px-6 py-5">
                  <div className="relative" ref={openMenuId === task._id ? menuRef : null}>
                    <button
                      className="text-slate-400 hover:text-slate-600"
                      onClick={() => setOpenMenuId(openMenuId === task._id ? null : task._id)}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                      </svg>
                    </button>
                    {openMenuId === task._id && (
                      <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-100 rounded-lg shadow-lg z-10">
                        <button
                          className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-gray-50 flex items-center gap-2"
                          disabled={viewLoading}
                          onClick={async () => {
                            setOpenMenuId(null);
                            setViewLoading(true);
                            try {
                              const res = await getTaskById(task._id);
                              setViewTask(res.data || res);
                            } catch { setViewTask(task); }
                            finally { setViewLoading(false); }
                          }}
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          View Details
                        </button>
                        {permissions.includes("PUT") && (
                          <button
                            className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-gray-50 flex items-center gap-2"
                            onClick={() => { setEditTask(task); setOpenMenuId(null); }}
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Edit
                          </button>
                        )}
                        {permissions.includes("DELETE") && (
                          <button
                            className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2"
                            onClick={() => { setDeleteTarget(task); setOpenMenuId(null); }}
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Delete
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <p className="text-sm text-slate-400">
            Page <span className="font-medium text-slate-600">{page}</span> of <span className="font-medium text-slate-600">{totalPages}</span>
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(1)}
              disabled={page === 1}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              title="First page"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7M18 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce((acc, p, i, arr) => {
                if (i > 0 && p - arr[i - 1] > 1) acc.push('...');
                acc.push(p);
                return acc;
              }, [])
              .map((item, i) =>
                item === '...' ? (
                  <span key={`ellipsis-${i}`} className="px-2 text-slate-400 text-sm">…</span>
                ) : (
                  <button
                    key={item}
                    onClick={() => setPage(item)}
                    className={`min-w-[32px] h-8 px-2 rounded-lg text-sm font-medium transition-all ${
                      page === item
                        ? 'bg-[#3d5af1] text-white shadow-sm'
                        : 'text-slate-500 hover:bg-gray-100'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              title="Last page"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M6 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <ViewTaskModal
        isOpen={!!viewTask}
        task={viewTask}
        onClose={() => setViewTask(null)}
      />

      <EditTaskModal
        isOpen={!!editTask}
        task={editTask}
        onClose={(refreshed) => { setEditTask(null); if (refreshed) fetchTasks(page); }}
      />

      <DeleteTaskModal
        isOpen={!!deleteTarget}
        taskName={deleteTarget?.taskName}
        loading={deleteLoading}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
}
