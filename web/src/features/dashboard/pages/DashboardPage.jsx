import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import dashboardService from "../services/dashboardService.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DashboardPage = () => {
  const [chartData, setChartData] = useState(null);
  const [isLoadingChart, setIsLoadingChart] = useState(true);
  const [chartError, setChartError] = useState("");
  const [chartPermissionMessage, setChartPermissionMessage] = useState("");
  const [records, setRecords] = useState(null);
  const [isLoadingRecords, setIsLoadingRecords] = useState(true);
  const [recordsError, setRecordsError] = useState("");
  const [recordsPermissionMessage, setRecordsPermissionMessage] = useState("");

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        setIsLoadingChart(true);
        setChartError("");

        const result = await dashboardService.getCharts();

        setChartData(result);
      } catch (error) {
        if (error.response?.status === 403) {
          setChartPermissionMessage(error.response?.data?.message);
        } else {
          setChartError(error.response?.data?.message);
        }
      } finally {
        setIsLoadingChart(false);
      }
    };

    fetchChartData();
  }, []);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        setIsLoadingRecords(true);
        setRecordsError("");

        const result = await dashboardService.getRecords();

        setRecords(result);
      } catch (error) {
        if (error.response?.status === 403) {
          setRecordsPermissionMessage(error.response?.data?.message);
        } else {
          setRecordsError(error.response?.data?.message);
        }
      } finally {
        setIsLoadingRecords(false);
      }
    };

    fetchRecords();
  }, []);

  const chart = {
    labels: chartData?.map((item) => item.category) || [],
    datasets: [
      {
        label: "Total Amount",
        data: chartData?.map((item) => Number(item.total_amount)) || [],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Total Amount by Category",
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = new Intl.NumberFormat("id-ID").format(context.parsed.y);

            return `Total: ${value}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => new Intl.NumberFormat("id-ID").format(value),
        },
      },
    },
  };

  const summary = {
    totalAmount: chartData?.reduce((total, item) => total + Number(item.total_amount), 0) || 0,

    totalRecords: chartData?.reduce((total, item) => total + Number(item.total_records), 0) || 0,

    totalCategories: chartData?.length || 0,
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatAmount = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(value));
  };

  const formatDate = (value) => {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(value));
  };

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>

      <p className="mt-2 text-slate-600">Welcome to Office Dashboard!</p>

      <div className="mt-8">
        {isLoadingChart && <p className="text-slate-500">Loading dashboard data...</p>}

        {chartError && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{chartError}</p>
        )}

        {chartData ? (
          <div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-500">Total Amount</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-800">
                  {formatCurrency(summary.totalAmount)}
                </h2>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-500">Total Records</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-800">{summary.totalRecords}</h2>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-500">Total Categories</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-800">
                  {summary.totalCategories}
                </h2>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
              <div className="h-80">
                <Bar data={chart} options={chartOptions} />
              </div>
            </div>
          </div>
        ) : (
          chartPermissionMessage && (
            <p className="py-6 text-center text-sm text-slate-500">{chartPermissionMessage}</p>
          )
        )}

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className={`${records ? "" : "hidden"} mb-6 text-lg font-semibold text-slate-800`}>
            Dashboard Records
          </h2>

          {isLoadingRecords && (
            <p className="text-sm text-slate-500">Loading dashboard records...</p>
          )}

          {recordsError && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{recordsError}</p>
          )}

          {records ? (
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
          ) : (
            recordsPermissionMessage && (
              <p className="py-6 text-center text-sm text-slate-500">{recordsPermissionMessage}</p>
            )
          )}
        </div>
      </div>
    </main>
  );
};

export default DashboardPage;
