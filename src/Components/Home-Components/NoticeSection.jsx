import React from "react";
import LineChart from "./Charts/LineChart";
import ClockImg from "../../../public/Icons/clock.png";
import TrendImg from "../../../public/Icons/trend.png";
import NoticeImg from "../../../public/Icons/megaphone.png";

function NoticeSection({ darkMode }) {
  return (
    <section
      id="notice-section"
      className="max-w-7xl mx-auto md:grid grid-cols-5 gap-6 mb-3 md:mb-6"
    >
      <div className="col-span-2 mb-3 md:mb-0">
        <LineChart />
      </div>
      <div className="col-span-2 mb-3 md:mb-0 ">
        <div className="w-full h-fit px-4 py-4 bg-[var(--bg-section)] shadow-sm rounded-xl border-2 border-[var(--border-color)]">
          <div className="py-4 border-b-2 border-[var(--border-color)] flex items-center justify-between mb-3 md:mb-6 ">
            <h3 className="text-lg tracking-wide font-semibold text-[var(--text-primary)]">Notices</h3>
            <button className="flex items-center justify-center text-[var(--btn-text)] bg-[var(--btn-bg)] rounded-sm cursor-pointer hover:bg-[var(--btn-hover)] h-10 w-24">
              View All
            </button>
          </div>
          {/* Card item 1*/}
          <div className="px-3 py-2 md:p-4 bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm hover:bg-[var(--hover-bg)] mb-6 rounded-md h-26 w-full relative">
            <div className="flex items-center gap-4">
            <div className="bg-blue-300 flex items-center justify-center rounded-full h-8 w-8 md:h-11 md:w-11">
                <img
                src={NoticeImg}
                alt="Icon"
                className="h-5 w-5 md:h-7 md:w-7 object-contain"
              />
            </div>
            <div>
              <h4 className="text-md md:text-lg font-semibold mb-1 ">
                New Syllabus instructions
              </h4>
              <div className="flex items-center gap-2 ml-1">
                <img src={ClockImg} alt="Clock Icon" className={`h-3 w-3 ${darkMode ? "invert" : "invert-0"}`} />{" "}
                <p className="text-sm md:text-md">Added on: 11 Mar, 2024 </p>
              </div>
            </div>
            </div>
      
             <div className="absolute bottom-3 md:right-3">
              <div className="bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] p-3 h-7 w-fit rounded-sm flex items-center justify-center">
                <p className="text-xs">28 Days</p>
              </div>
            </div>
      
          </div>
          {/* Card item 2*/}
          <div className="px-3 py-2 md:p-4 bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm hover:bg-[var(--hover-bg)] mb-6 rounded-md h-32 md:h-26 w-full relative">
            <div className="flex items-center gap-4">
            <div className="bg-green-300 flex items-center justify-center rounded-full h-8 w-8 md:h-11 md:w-11">
                <img
                src={NoticeImg}
                alt="Icon"
                className="h-5 w-5 md:h-7 md:w-7 object-contain"
              />
            </div>
            <div>
              <h4 className="text-md md:text-lg font-semibold mb-1 ">
                World Environment Day Program...!!!
              </h4>
              <div className="flex items-center gap-2 ml-1">
                <img src={ClockImg} alt="Clock Icon" className={`h-3 w-3 ${darkMode ? "invert" : "invert-0"}`} />{" "}
                <p className="text-sm md:text-md">Added on: 21 Apr, 2024 </p>
              </div>
            </div>
            </div>
      
             <div className="absolute bottom-3 md:right-3">
              <div className="bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] p-3 h-7 w-fit rounded-sm flex items-center justify-center">
                <p className="text-xs">12 Days</p>
              </div>
            </div>
      
          </div>
          {/* Card item 3*/}
          <div className="px-3 py-2 md:p-4 bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm hover:bg-[var(--hover-bg)] mb-6 rounded-md h-26 w-full relative">
            <div className="flex items-center gap-4">
            <div className="bg-red-300 flex items-center justify-center rounded-full h-8 w-8 md:h-11 md:w-11">
                <img
                src={NoticeImg}
                alt="Icon"
                className="h-5 w-5 md:h-7 md:w-7 object-contain"
              />
            </div>
            <div>
              <h4 className="text-md md:text-lg font-semibold mb-1 ">
                Exam Preparation Notice
              </h4>
              <div className="flex items-center gap-2 ml-1">
                <img src={ClockImg} alt="Clock Icon" className={`h-3 w-3 ${darkMode ? "invert" : "invert-0"}`} />{" "}
                <p className="text-sm md:text-md">Added on: 13 Mar, 2024 </p>
              </div>
            </div>
            </div>
      
             <div className="absolute bottom-3 md:right-3">
              <div className="bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] p-3 h-7 w-fit rounded-sm flex items-center justify-center">
                <p className="text-xs">12 Days</p>
              </div>
            </div>
      
          </div>
          {/* Card item 4*/}
          <div className="px-3 py-2 md:p-4 bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm hover:bg-[var(--hover-bg)] mb-6 rounded-md h-26 w-full relative">
            <div className="flex items-center gap-4">
            <div className="bg-yellow-300 flex items-center justify-center rounded-full h-8 w-8 md:h-11 md:w-11">
                <img
                src={NoticeImg}
                alt="Icon"
                className="h-5 w-5 md:h-7 md:w-7 object-contain"
              />
            </div>
            <div>
              <h4 className="text-md md:text-lg font-semibold mb-1 ">
                Online Classes Preparation
              </h4>
              <div className="flex items-center gap-2 ml-1">
                <img src={ClockImg} alt="Clock Icon" className={`h-3 w-3 ${darkMode ? "invert" : "invert-0"}`} />{" "}
                <p className="text-sm md:text-md">Added on: 24 May, 2024</p>
              </div>
            </div>
            </div>
      
             <div className="absolute bottom-3 md:right-3">
              <div className="bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] p-3 h-7 w-fit rounded-sm flex items-center justify-center">
                <p className="text-xs ">2 Days</p>
              </div>
            </div>
      
          </div>
          {/* Card item 5*/}
          <div className="px-3 py-2 md:p-4 bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm hover:bg-[var(--hover-bg)] mb-6 md:mb-0 rounded-md h-26 w-full relative">
            <div className="flex items-center gap-4">
            <div className="bg-cyan-300 flex items-center justify-center rounded-full h-8 w-8 md:h-11 md:w-11">
                <img
                src={NoticeImg}
                alt="Icon"
                className="h-5 w-5 md:h-7 md:w-7 object-contain"
              />
            </div>
            <div>
              <h4 className="text-md md:text-lg font-semibold mb-1 ">
                Exam Time Table Release
              </h4>
              <div className="flex items-center gap-2 ml-1">
                <img src={ClockImg} alt="Clock Icon" className={`h-3 w-3 ${darkMode ? "invert" : "invert-0"}`} />{" "}
                <p className="text-sm md:text-md">Added on: 24 May, 2024 </p>
              </div>
            </div>
            </div>
      
             <div className="absolute bottom-3 md:right-3">
              <div className="bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] p-3 h-7 w-fit rounded-sm flex items-center justify-center">
                <p className="text-xs">12 Days</p>
              </div>
            </div>
      
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        {/* card 1 */}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] border-2 border-[var(--border-color)] h-fit w-full shadow-sm p-4 rounded-lg flex flex-col justify-center relative">
          <div className="bg-green-500 rounded-sm text-white absolute bottom-3 right-3 h-6 w-fit px-2 flex items-center justify-center gap-1 border-2 border-[var(--border-color)] text-xs"><img src={TrendImg} alt="Icon" className="h-3 w-3 object-contain " />1.2%</div>
          <h4 className="text-xl">Total Fee Collected</h4>
          <p className="font-semibold text-lg">$ 2,500,002</p>
        </div>
        {/* card 2 */}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] border-2 border-[var(--border-color)] h-fit w-full shadow-sm p-4 rounded-lg flex flex-col justify-center relative">
          <div className="bg-red-500 rounded-sm text-white absolute bottom-3 right-3 h-6 w-fit px-2 flex items-center justify-center gap-1 border-2 border-[var(--border-color)] text-xs"><img src={TrendImg} alt="Icon" className="h-3 w-3 object-contain" />1.2%</div>
          <h4 className="text-xl">Fine Collected till date</h4>
          <p className="font-semibold text-lg">$ 45,664</p>
        </div>
        {/* card 3 */}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] border-2 border-[var(--border-color)] h-fit w-full shadow-sm p-4 rounded-lg flex flex-col justify-center relative">
          <div className="bg-cyan-500 rounded-sm text-white absolute bottom-3 right-3 h-6 w-fit px-2 flex items-center justify-center gap-1 border-2 border-[var(--border-color)] text-xs"><img src={TrendImg} alt="Icon" className="h-3 w-3 object-contain" />1.2%</div>
          <h4 className="text-xl">Student Not Paid</h4>
          <p className="font-semibold text-lg">$ 545</p>
        </div>
        {/* card 4 */}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] border-2 border-[var(--border-color)] h-fit w-full shadow-sm p-4 rounded-lg flex flex-col justify-center relative">
          <div className="bg-red-500 rounded-sm text-white absolute bottom-3 right-3 h-6 w-fit px-2 flex items-center justify-center gap-1 border-2 border-[var(--border-color)] text-xs"><img src={TrendImg} alt="Icon" className="h-3 w-3 object-contain" />1.2%</div>
          <h4 className="text-xl">Total Outstanding</h4>
          <p className="font-semibold text-lg">$ 455,664</p>
        </div>
      </div>
    </section>
  );
}

export default NoticeSection;
