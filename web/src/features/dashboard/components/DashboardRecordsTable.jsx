const DashboardRecordsTable = ({ records, formatAmount, formatDate }) => {
  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="mb-6 text-lg font-semibold text-slate-800">Dashboard Records</h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-175 text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Record Date</th>
              <th className="px-4 py-3 font-medium">Office</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-b border-slate-100 last:border-0">
                <td className="px-4 py-3 font-medium text-slate-800">{record.title}</td>

                <td className="px-4 py-3 text-slate-600">{record.category}</td>

                <td className="px-4 py-3 text-slate-600">{formatAmount(record.amount)}</td>

                <td className="px-4 py-3 text-slate-600">{formatDate(record.record_date)}</td>

                <td className="px-4 py-3 text-slate-600">{record.office_name}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {records.length === 0 && (
          <p className="py-6 text-center text-sm text-slate-500">No records available.</p>
        )}
      </div>
    </div>
  );
};

export default DashboardRecordsTable;
