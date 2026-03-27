import React, { useState } from "react";
import BarChart from "./Charts/BarChart";
import DownImg from "../../../public/Icons/down.png";
import CrossImg from "../../../public/Icons/cross-button.png";
import CheckImg from "../../../public/Icons/check.png";
import TeacherImg1 from '../../../public/Images/Teachers/teacher-04.webp';
import TeacherImg2 from '../../../public/Images/Teachers/teacher-05.webp';

function FeeSection() {
  const leaveFilter = ["Today", "This Week", "This Month"];
  const [dropdown, setDropdown] = useState(false);
  const [dropdownItem, setDropdownItem] = useState(leaveFilter[0]);

  const handleToggle = (item) => {
    setDropdownItem(item);
    setDropdown(false);
  };
  return (
    <section
      id="fee-section"
      className="max-w-7xl mx-auto md:grid grid-cols-3 gap-6 mb-3 md:mb-6"
    >
      <div className="col-span-2">
        <BarChart />
      </div>
      <div className="bg-[var(--bg-section)] text-[var(--text-primary)] shadow-sm rounded-xl border-2 border-[var(--border-color)] py-4 px-4">
        <div className="flex items-center justify-between py-4 border-b-2 border-[var(--border-color)] mb-3">
          <h3 className="text-lg tracking-wide font-semibold">
            Leave Requests
          </h3>
          <div className="relative">
            <button
              onClick={() => setDropdown((prev) => !prev)}
              className="h-9 w-30 cursor-pointer bg-[var(--btn-bg)] hover:bg-[var(--btn-hover)] text-[var(--btn-text)] transition-colors duration-300 ease-in-out group flex items-center justify-center gap-2 rounded-sm"
            >
              {dropdownItem}{" "}
              <img
                src={DownImg}
                alt="DropDown icon"
                className="invert h-5 w-5 object-contain transition-transform duration-300 ease-out group-hover:rotate-180"
              />
            </button>
            {dropdown && (
              <ul className="absolute top-full left-0 mt-1 w-36 h-fit bg-[var(--bg-menu)] shadow-sm z-20">
                {leaveFilter.map((item, index) => (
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
        {/* Card 1 start*/}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] rounded-lg shadow-sm px-2 md:px-6 py-2 h-fit mb-5">
          <div className="grid grid-cols-[auto_1fr_auto] gap-4 w-full py-2 items-center">
            <img
              src={TeacherImg1}
              alt="Profile Picture"
              className="h-12 w-12 md:h-16 md:w-16 object-contain rounded-sm md:rounded-md"
            />
            <div className="flex flex-col justify-center mb-1">
              <div className="bg-red-200 h-fit p-1 w-fit rounded-sm flex items-center justify-center">
                <p className="text-red-600 text-[0.4rem] md:text-[0.6rem]">Emergency</p>
              </div>
              <h4 className="font-semibold md:text-lg">James Doe</h4>
              <p className="text-sm md:text-md">Physics Teacher</p>
            </div>
            <div className="flex flex-row items-center justify-center gap-2">
                <button className="bg-green-600 rounded-sm h-5 w-5 md:h-6 md:w-6 cursor-pointer hover:bg-green-500 flex items-center justify-center"><img src={CheckImg} alt="Button Icon" className="h-3 w-3 md:h-4 md:w-4 invert object-contain" /></button>
                <button className="bg-red-600 rounded-sm h-5 w-5 md:h-6 md:w-6 cursor-pointer hover:bg-red-500 flex items-center justify-center"><img src={CrossImg} alt="Button Icon" className="h-3 w-3 md:h-4 md:w-4 invert object-contain" /></button>
            </div>
          </div>
          <div className="py-2 flex text-xs md:text-md items-center justify-between">
            <p>Leave: <strong>12 - 16 May</strong></p>
            <p>Apply on: <strong>12 May</strong></p>
          </div>
        </div>
        {/* Card 1 end*/}
        {/* Card 2 start*/}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm px-2 md:px-6 py-2 h-fit rounded-lg mb-5 md:mb-0">
          <div className="grid grid-cols-[auto_1fr_auto] gap-4 w-full py-2 items-center">
            <img
              src={TeacherImg2}
              alt="Profile Picture"
              className="h-12 w-12 md:h-16 md:w-16 object-contain rounded-sm md:rounded-md"
            />
            <div className="flex flex-col justify-center ">
              <div className="bg-amber-200 h-fit p-1 w-fit rounded-sm flex items-center justify-center mb-1">
                <p className="text-amber-600 text-[0.4rem] md:text-[0.6rem]">Casual</p>
              </div>
              <h4 className="font-semibold md:text-lg">Will Smiths</h4>
              <p className="text-sm md:text-md">Account Teacher</p>
            </div>
            <div className="flex flex-row items-center justify-center gap-2">
                <button className="bg-green-600 rounded-sm h-5 w-5 md:h-6 md:w-6 cursor-pointer hover:bg-green-500 flex items-center justify-center"><img src={CheckImg} alt="Button Icon" className="h-3 w-3 md:h-4 md:w-4 invert object-contain" /></button>
                <button className="bg-red-600 rounded-sm h-5 w-5 md:h-6 md:w-6 cursor-pointer hover:bg-red-500 flex items-center justify-center"><img src={CrossImg} alt="Button Icon" className="h-3 w-3 md:h-4 md:w-4 invert object-contain" /></button>
            </div>
          </div>
          <div className="py-2 flex text-xs md:text-md items-center justify-between">
            <p>Leave: <strong>12 - 16 May</strong></p>
            <p>Apply on: <strong>12 May</strong></p>
          </div>
        </div>
        {/* Card 2 end*/}
  
  
   
    
      </div>
    </section>
  );
}

export default FeeSection;
