import { useEffect, useState } from "react";
import dashboardService from "../services/dashboardService.js";
import DashboardSummary from "../components/DashboardSummary.jsx";
import DashboardChart from "../components/DashboardChart.jsx";
import DashboardRecordsTable from "../components/DashboardRecordsTable.jsx";
import { formatCurrency, formatDate } from "../utils/dashboardFormatter.js";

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

  const summary = {
    totalAmount: chartData?.reduce((total, item) => total + Number(item.total_amount), 0) || 0,

    totalRecords: chartData?.reduce((total, item) => total + Number(item.total_records), 0) || 0,

    totalCategories: chartData?.length || 0,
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

        {chartData && (
          <>
            <DashboardSummary summary={summary} formatCurrency={formatCurrency} />

            <DashboardChart chartData={chartData} />
          </>
        )}

        {!chartData && chartPermissionMessage && (
          <p className="py-6 text-center text-sm text-slate-500">{chartPermissionMessage}</p>
        )}

        <div className="mt-8">
          {isLoadingRecords && (
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-500">Loading dashboard records...</p>
            </div>
          )}

          {recordsError && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{recordsError}</p>
          )}

          {records && (
            <DashboardRecordsTable
              records={records}
              formatAmount={formatCurrency}
              formatDate={formatDate}
            />
          )}

          {!records && recordsPermissionMessage && (
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="py-6 text-center text-sm text-slate-500">{recordsPermissionMessage}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default DashboardPage;
