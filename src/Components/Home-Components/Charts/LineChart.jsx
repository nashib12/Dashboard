import React from "react";
import {
  Chart as ChartJs,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Legend,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJs.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Legend,
  Tooltip,
);

function LineChart() {
  const monthlyEarning = [
    90000, 120000, 40000, 20000, 70000, 65000, 110000, 24000, 67000, 92000,
    250000, 30020,
  ];
  const monthlyExpenses = [
    90000, 120000, 40000, 20000, 70000, 65000, 110000, 24000, 67000, 92000,
    250000, 30000,
  ];
  const labels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Nov",
    "Dec",
  ];

  const data = {
    labels,
    datasets: [
      {
        data: monthlyEarning,
        borderColor: "rgba(39, 31, 234, 0.73)",
        backgroundColor: "rgba(92, 89, 183, 0.63)",
        tension: 0.4,
      },
    ],
  };
  const data1 = {
    labels,
    datasets: [
      {
        data: monthlyExpenses,
        borderColor: "rgba(231, 208, 10, 0.75)",
        backgroundColor: "rgba(191, 179, 82, 0.75)",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        title: { display: true, text: "Months" },
        grid: { display: false},
      },
      y: {
        title: { display: true, text: "Amount (Rs)" },
        grid: { display: false},
      },
    },
  };

  const totalEarning = monthlyEarning.reduce(
    (total, currValue) => total + currValue,
    0,
  );
  const totalExpenses = monthlyExpenses.reduce(
    (total, currValue) => total + currValue,
    0,
  );

  return (
    <>
      <div className="h-90 px-4 py-4 shadow-sm rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-section)] text-[var(--text-primary)] mb-6">
        <div className="flex flex-col mb-3 font-semibold tracking-wide">
          <h3>Total Earnings</h3>
          <h4 className="text-lg mt-2">${totalEarning}</h4>
        </div>
        <div className="w-full h-60">
          <Line data={data} options={options} />
        </div>
      </div>
      <div className="h-90 px-4 py-4 shadow-sm rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-section)] text-[var(--text-primary)]">
        <div className="flex flex-col mb-3 font-semibold tracking-wide">
          <h3>Total Expenses</h3>
          <h4 className="text-lg mt-2">${totalExpenses}</h4>
        </div>
        <div className="w-full h-60">
          <Line data={data1} options={options} />
        </div>
      </div>
    </>
  );
}

export default LineChart;
