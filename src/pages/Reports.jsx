import React, { useEffect, useState } from 'react';
import StatsCards from '../components/StatsCards';
import ProductivityTable from '../features/operators/ProductivityTable';
import api from '../services/api';
import useAuth from '../hooks/useAuth';
import Loader from '../components/Loader';

export default function Reports() {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports/reportAndAnalysis')
      .then(res => setReportData(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const { role } = useAuth();
  const isSuperAdmin = role?.toLowerCase() === 'superadmin';
  const taskSummary = reportData?.task_report?.summary;
  const operatorSummary = reportData?.operator_report?.summary;
  const totalAdmins = reportData?.admin_report?.length ?? 0;

  const stats = reportData ? [
    ...(isSuperAdmin ? [{ title: "Total Admins", value: totalAdmins, sub: `${totalAdmins} registered`, icon: "🛡️" }] : []),
    { title: "Total Tasks", value: taskSummary?.total ?? 0, sub: `${taskSummary?.completed ?? 0} completed`, icon: "📋" },
    { title: "Pending Tasks", value: taskSummary?.pending ?? 0, sub: `${taskSummary?.overdue ?? 0} overdue`, icon: "⏳" },
    { title: "Total Operators", value: operatorSummary?.total_operators ?? 0, sub: `${operatorSummary?.active_operators ?? 0} active`, icon: "👥" },
  ] : [];

  return (
    <div className="p-4 sm:p-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Reports & Analytics</h1>
          <p className="text-slate-500 text-sm mt-1">Task analytics and operator performance</p>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="mb-10">
            <StatsCards stats={stats} />
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
            <div className="px-6 py-5 border-b border-gray-50">
              <h2 className="text-lg font-bold text-slate-800">Operator Productivity</h2>
            </div>
            <ProductivityTable operators={reportData?.operator_report?.operators ?? []} />
          </div>
        </>
      )}
    </div>
  );
}