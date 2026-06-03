import React, { useState } from 'react';
import TaskTable from '../features/tasks/TaskTable';
import CreateTaskModal from '../features/tasks/CreateTaskModal';

export default function Tasks() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const permissions = JSON.parse(localStorage.getItem('permissions')) || [];

  return (
    <div className="p-4 sm:p-8 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Task Management</h1>
          <p className="text-slate-500 text-sm mt-1">Create and monitor scanning tasks</p>
        </div>
        {permissions.includes("POST")&&<button
          onClick={() => setIsModalOpen(true)}
          className="self-start sm:self-auto bg-[#3d5af1] hover:bg-[#3249d6] text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-bold transition-all shadow-md"
        >
          <span className="text-xl leading-none">+</span> Create Task
        </button>}
      </div>

      {/* Search Bar */}
      <div className="relative mb-6 max-w-sm">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <TaskTable key={refreshKey} searchTerm={searchTerm} />
      </div>
      <CreateTaskModal isOpen={isModalOpen} onClose={(created) => { setIsModalOpen(false); if (created) setRefreshKey(k => k + 1); }} />
    </div>
  );
}