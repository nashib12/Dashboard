import React, { useState } from "react";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";
import DownImg from '../../../../public/Icons/down.png';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function BarChart() {
  const filterList = ["Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"];
  const [dropdown, setDropdown] = useState(false);
  const [dropdownItem, setDropdownItem] = useState(filterList[0]);

  const handleToggle = (item) => {
    setDropdownItem(item);
    setDropdown(false);
  };

  const feeData = [
    { month: "Janurary", total_fee: 100000, collected_fee: 80000 },
    { month: "February", total_fee: 160000, collected_fee: 136000 },
    { month: "March", total_fee: 90000, collected_fee: 86000 },
    { month: "April", total_fee: 170000, collected_fee: 127500 },
    { month: "May", total_fee: 140000, collected_fee: 137500 },
    { month: "June", total_fee: 100000, collected_fee: 50000 },
    { month: "July", total_fee: 200000, collected_fee: 170000 },
    { month: "August", total_fee: 120000, collected_fee: 80000 },
    { month: "September", total_fee: 110000, collected_fee: 109000 },
    { month: "October", total_fee: 80000, collected_fee: 76000 },
    { month: "November", total_fee: 85000, collected_fee: 36000 },
    { month: "December", total_fee: 176000, collected_fee: 152000 },
  ];

  const labels = feeData.map((items) => items.month);
  const feeCollection = feeData.map((items) => items.collected_fee);
  const remainingFee = feeData.map(
    (items) => items.total_fee - items.collected_fee,
  );

  const data = {
    labels,
    datasets: [
      {
        label: "Collected Fee",
        data: feeCollection,
        backgroundColor: "rgba(34,197,94,0.9)",
        stack: "total",
      },

      {
        label: "Remaining Fee",
        data: remainingFee,
        backgroundColor: "rgba(220,220,220,0.6)",
        stack: "total",
      },
    ],
  };

  const options = {
    responsive: true,
     maintainAspectRatio: false,
    indexAxis: "x",
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: Rs ${context.raw}`;
          },
        },
      },
    },
    scales: {
      x: {
        stacked: true,
         grid: { display: false},
      },
      y: {
        stacked: true,
      },
    },
  };

  return (
    <div className="w-full h-fit px-4 py-2 bg-[var(--bg-section)] text-[var(--text-primary)] shadow-sm rounded-xl border-2 border-[var(--border-color)]">
      <div className="flex items-center justify-between py-4 border-b-2 border-[var(--border-color)]">
        <h3 className="text-lg tracking-wide font-semibold">Fees Collection</h3>
        <div className="relative">
          <button onClick={() => setDropdown(prev => !prev)} className="h-9 w-36 cursor-pointer bg-[var(--btn-bg)] hover:bg-[var(--btn-hover)] text-[var(--btn-text)] transition-colors duration-300 ease-in-out group flex items-center justify-center gap-2 rounded-sm">
            {dropdownItem}{" "}
            <img
              src={DownImg}
              alt="DropDown icon"
              className="invert h-5 w-5 object-contain transition-transform duration-300 ease-out group-hover:rotate-180"
            />
          </button>
          {dropdown && (
            <ul className="absolute top-full left-0 mt-1 w-36 h-fit bg-[var(--bg-menu)] shadow-md">
              {filterList.map((item, index) => (
                <li
                  key={index}
                  onClick={() => handleToggle(item)}
                  className="hover:bg-[var(--hover-bg)] p-2 cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="py-4 w-full h-80">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}

export default BarChart;
