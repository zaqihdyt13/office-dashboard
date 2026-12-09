import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import dashboardService from "../services/dashboardService.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DashboardPage = () => {
  const [chartData, setChartData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const result = await dashboardService.getCharts();

        setChartData(result);

        console.log("Dashboard chart data:", result);
      } catch (error) {
        setErrorMessage(error.response?.data?.message || "Unable to load dashboard data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchChartData();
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

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>

      <p className="mt-2 text-slate-600">Welcome to Office Dashboard!</p>

      <div className="mt-8">
        {isLoading && <p className="text-slate-500">Loading dashboard data...</p>}

        {errorMessage && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{errorMessage}</p>
        )}

        {chartData && (
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="h-80">
              <Bar data={chart} options={chartOptions} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default DashboardPage;
