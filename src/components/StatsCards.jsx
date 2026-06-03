export default function StatsCards({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((item, index) => (
        <div key={index} className="bg-white rounded-2xl shadow-sm p-6 flex justify-between items-start">
          <div>
            <p className="text-gray-500 text-sm">{item.title}</p>
            <h2 className="text-2xl font-semibold text-gray-900 mt-1">{item.value}</h2>
            <p className="text-green-500 text-sm mt-1">{item.sub}</p>
          </div>
          <div className="bg-blue-100 text-blue-600 p-2 rounded-lg text-xl">
            {item.icon}
          </div>
        </div>
      ))}
    </div>
  );
}