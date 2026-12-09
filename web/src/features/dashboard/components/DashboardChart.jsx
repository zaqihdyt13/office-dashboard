import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DashboardChart = ({ chartData }) => {
  const chart = {
    labels: chartData.map((item) => item.category),
    datasets: [
      {
        label: "Total Amount",
        data: chartData.map((item) => Number(item.total_amount)),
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
    <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <div className="h-80">
        <Bar data={chart} options={chartOptions} />
      </div>
    </div>
  );
};

export default DashboardChart;
