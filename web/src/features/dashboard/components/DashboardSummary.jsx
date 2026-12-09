import Card from "../../../components/ui/Card.jsx";

const DashboardSummary = ({ summary, formatCurrency }) => {
  const summaryItems = [
    {
      label: "Total Amount",
      value: formatCurrency(summary.totalAmount),
    },
    {
      label: "Total Records",
      value: summary.totalRecords,
    },
    {
      label: "Total Categories",
      value: summary.totalCategories,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {summaryItems.map((item) => (
        <Card key={item.label}>
          <p className="text-sm text-slate-500">{item.label}</p>

          <h2 className="mt-2 text-2xl font-bold text-slate-800">{item.value}</h2>
        </Card>
      ))}
    </div>
  );
};

export default DashboardSummary;
