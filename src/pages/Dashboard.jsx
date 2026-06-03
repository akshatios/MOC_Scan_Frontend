import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import api from "../services/api";
import useAuth from "../hooks/useAuth";

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const ClipboardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
    <rect x="9" y="3" width="6" height="4" rx="1" />
  </svg>
);
const FileIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

function StatCard({ title, value, sub, subColor = "text-green-500", icon }) {
  return (
    <div className="bg-white rounded-xl p-5 flex justify-between items-start shadow-sm border border-gray-100 flex-1 min-w-0">
      <div className="flex flex-col gap-1">
        <span className="text-sm text-gray-500 font-medium">{title}</span>
        <span className="text-3xl font-bold text-gray-800">{value}</span>
        <span className={`text-sm font-medium ${subColor}`}>{sub}</span>
      </div>
      <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400 flex-shrink-0">
        {icon}
      </div>
    </div>
  );
}

function TaskOverview({ completed, inProgress, pending, total }) {
  const taskData = [
    { label: "Completed",   count: completed, color: "bg-green-500", dotColor: "bg-green-500" },
    { label: "In Progress", count: inProgress, color: "bg-blue-500",  dotColor: "bg-blue-500"  },
    { label: "Pending",     count: pending,   color: "bg-gray-400",  dotColor: "bg-gray-400"  },
  ];
  const totalTasks = total || 1;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-full">
      <h2 className="text-base font-semibold text-gray-800 mb-5">Task Overview</h2>

      <div className="flex w-full h-3 rounded-full overflow-hidden mb-6 gap-px">
        {taskData.map((t) => (
          <div key={t.label} className={t.color} style={{ width: `${(t.count / totalTasks) * 100}%` }} />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-12 gap-y-3">
        {taskData.map((t) => (
          <div key={t.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${t.dotColor}`} />
              {t.label}
            </div>
            <span className="text-sm font-semibold text-gray-700">{t.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LatestTasks({ tasks }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-full">
      <h2 className="text-base font-semibold text-gray-800 mb-4">Latest Tasks</h2>
      {tasks.length === 0 ? (
        <p className="text-sm text-gray-400">No recent tasks.</p>
      ) : (
        <ul className="divide-y divide-gray-50">
          {tasks.map((task, i) => (
            <li key={task.id ?? i} className="flex items-start justify-between py-3.5 gap-4">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-indigo-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-800">{task.title ?? task.name ?? `Task #${i + 1}`}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{task.status}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { role } = useAuth();

  useEffect(() => {
    api.get("/dashboard/totalDetails")
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const topCards = [
    ...(role !== "Admin" ? [{ title: "Total Admins", value: data.total_admins, sub: "Registered admins", icon: <ShieldIcon /> }] : []),
    { title: "Total Operators", value: data.total_operators ?? data.total_users ?? 0, sub: "Registered operators", icon: <UsersIcon /> },
    { title: "Total Tasks",     value: data.total_tasks,     sub: "All tasks",             icon: <ClipboardIcon /> },
    { title: "Pending Tasks",   value: data.pending_tasks,   sub: "Awaiting action",      subColor: "text-orange-500", icon: <FileIcon /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 overflow-auto">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Platform-wide overview and system health</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {topCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 min-w-0">
          <TaskOverview
            completed={data.completed_tasks}
            inProgress={data.in_progress_tasks}
            pending={data.pending_tasks}
            total={data.total_tasks}
          />
        </div>
        <div className="w-full lg:w-96 flex-shrink-0">
          <LatestTasks tasks={data.latest_tasks} />
        </div>
      </div>
    </div>
  );
}
