import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function PieChart( {chartData, radius} ) {

  const dataArray = [chartData?.today, chartData?.thisWeek, chartData?.last15Days, chartData?.thisMonth];
  const data = {
    labels: ["Today", "This Week", "Last 15 Days", "This Month"],
    datasets: [
      {
        label: "Attendance",
        data: dataArray, 
        backgroundColor: ["#03AED2", "#F8DE22", "#F45B26", "#D12052" ],
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: radius,
    maintainAspectRatio : false, 
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return <Doughnut data={data} options={options} />;
}

export default PieChart;
