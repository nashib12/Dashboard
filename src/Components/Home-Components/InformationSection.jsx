import React, { useContext, useEffect, useState } from "react";
import AddImg from "../../../public/Icons/plus.png";
import DownImg from "../../../public/Icons/down.png";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import PieChart from "./Charts/PieChart";
import useEmblaCarousel from "embla-carousel-react";
import DataContext from "../DataContext";
import EventImg from "../../../public/Icons/event.png";
import LeftArrowImg from "../../../public/Icons/arrow.png";
import RightArrowImg from "../../../public/Icons/right-arrow.png";
import CalendarImg from "../../../public/Icons/calendar.png";
import ReportImg from "../../../public/Icons/report.png";
import ExamImg from "../../../public/Icons/checked.png";
import FeeImg from "../../../public/Icons/dollar.png";
import HomeWImg from "../../../public/Icons/exam.png";
import Imgimg from "../../../public/Icons/book.png";
import TEacherImg1 from "../../../public/Images/Teachers/teacher-01.webp";
import TEacherImg2 from "../../../public/Images/Teachers/teacher-02.webp";
import TEacherImg3 from "../../../public/Images/Teachers/teacher-03.webp";

function InformationSection({ darkMode }) {
  const [dropdown, setDropdown] = useState(false);
  const [dropdown1, setDropdown1] = useState(false);
  const [classNum, setClassNum] = useState("Class I");
  const { attendance } = useContext(DataContext);

  const attendanceSelection = [
    { key: "today", title: "Today" },
    { key: "thisWeek", title: "This Week" },
    { key: "last15Days", title: "Last 15 Days" },
    { key: "thisMonth", title: "This Month" },
  ];

  const [day, setDay] = useState("Today");
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(attendance);
  }, [attendance]);

  const handleToggle = ({ item }) => {
    setDay(item.title);
    setDropdown(false);
    setData(attendance[item.key]);
  };

  const handleClassToggle = (item) => {
    setClassNum(item);
    setDropdown1(false);
  };

  const slides = ["Slide 1", "Slides 2", "Slides 3", "Slides 4", "Slides 5"];
  return (
    <section
      id="information-section"
      className="max-w-7xl mx-auto mb-3 md:mb-6 grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      <div className="w-full h-full shadow-sm bg-[var(--bg-section)] px-4 py-4 rounded-xl border-2 border-[var(--border-color)]">
        <div className="py-4 border-b-2 border-[var(--border-color)] flex items-center justify-between text-[var(--text-primary)] mb-3 md:mb-6">
          <h3 className="text-xl md:text-2xl tracking-wide font-semibold">Schedules</h3>
          <button className="cursor-pointer bg-[var(--btn-bg)] hover:bg-[var(--btn-hover)] flex items-center justify-center gap-2 h-9 w-30 text-[var(--btn-text)] rounded-sm">
            <img
              src={AddImg}
              alt="Add Icon"
              className="h-5 w-5 object-contain invert"
            />
            Add New
          </button>
        </div>
        <div className="flex items-center justify-center mb-3 md:mb-6">
          <Calendar />
        </div>
        <div className="py-4 flex flex-col gap-4 ">
          <h3 className="text-xl md:text-2xl text-[var(--text-primary)] tracking-wide">Upcoming Events</h3>
          <div className="border-l-8 rounded-xl border-blue-400 px-4 md:px-6 flex flex-col gap-2 py-4 bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-md mb-3">
            <div className="mb-1 md:mb-3 flex items-center gap-3 md:gap-6">
              <img
                src={EventImg}
                alt="Event Icon"
                className={`h-6 w-6 md:h-12 md:w-12 object-contain ${darkMode ? "invert" : "invert-0"}`}
              />
              <div>
                <h3 className="text-sm md:text-md mb-1">Parents, Teacher Meet</h3>
                <p className="text-sm md:text-md">15 July, 2024</p>
              </div>
            </div>
            <p className="text-sm md:text-md">09:10 AM - 12:30 PM</p>
          </div>
          <div className="text-sm md:text-md border-l-8 rounded-xl border-purple-400 px-4 md:px-6 flex flex-col gap-2 py-4 bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm mb-3">
            <div className="mb-1 md:mb-3 flex items-center gap-3 md:gap-6">
              <img
                src={EventImg}
                alt="Event Icon"
                className={`h-6 w-6 md:h-12 md:w-12 object-contain ${darkMode ? "invert" : "invert-0"}`}
              />
              <div>
                <h3 className="mb-1">Parents, Teacher Meet</h3>
                <p>19 July, 2024</p>
              </div>
            </div>
            <p>09:10 AM - 12:30 PM</p>
          </div>
          <div className=" text-sm md:text-md border-l-8 rounded-xl border-red-400 px-4 md:px-6 flex flex-col gap-2 py-4 bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-md mb-3">
            <div className="mb-1 md:mb-3 flex items-center gap-3 md:gap-6">
              <img
                src={EventImg}
                alt="EVent Icon"
                className={`h-6 w-6 md:h-12 md:w-12 object-contain ${darkMode ? "invert" : "invert-0"}`}
              />
              <div>
                <h3 className="mb-1">Vacation Meeting</h3>
                <p>15 July, 2024</p>
              </div>
            </div>
            <p>09:10 AM - 12:30 PM</p>
          </div>
        </div>
      </div>
      <div className="w-full h-full shadow-md bg-[var(--bg-section)] px-4 py-4 rounded-xl border-2 border-[var(--border-color)] ">
        <div className="py-4 flex items-center justify-between border-b-2 border-[var(--border-color)] text-[var(--text-primary)] mb-3 md:mb-6">
          <h3 className="text-xl tracking-wide font-semibold">Attendance</h3>
          <div className="relative">
            <button
              onClick={() => setDropdown((prev) => !prev)}
              className="cursor-pointer bg-[var(--btn-bg)] hover:bg-[var(--bth-hover)] border border-[var(--border-color)] flex items-center justify-center gap-2 h-9 w-fit px-4 text-[var(--btn-text)] group rounded-sm"
            >
              {day}{" "}
              <img
                src={DownImg}
                alt="Add Icon"
                className="h-5 w-5 object-contain invert transition-transform duration-300 ease-in-out  group-hover:rotate-180"
              />
            </button>
            {dropdown && (
              <ul className="bg-[var(--bg-menu)] text-[var(--text-main)] shadow-md absolute top-full right-0 w-36">
                {attendanceSelection.map((item) => (
                  <li
                    key={item.key}
                    onClick={() => handleToggle({ item })}
                    className="hover:bg-[var(--hover-bg)] px-4 py-4 cursor-pointer"
                  >
                    {item.title}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="flex items-center justify-center h-60 md:h-80 w-full mb-3 md:mb-6">
          <PieChart chartData={data} radius={90}  />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
          <Carousel slides={slides} img={"bg-[url(/public/Images/Pattern/pattern2.webp)]"} />
          <Carousel slides={slides} img={"bg-[url(/public/Images/Pattern/pattern3.webp)]"} />
        </div>
      </div>
      <div className="w-full h-full shadow-md rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-section)] px-4 flex flex-col gap-6 py-4">
        <div className="bg-[var(--bg-main)] shadow-sm h-fit md:h-1/3 w-full rounded-lg px-4 py-4 ">
          <div className="py-4 border-b-2 border-[var(--border-color)] mb-3">
            <h3 className="text-xl tracking-wide font-semibold text-[var(--text-secondary)]">Quick Links</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 py-2 text-[var(--text-primary)]">
            <button className="flex flex-col items-center rounded-md cursor-pointer bg-green-400 justify-center gap-0.5 shadow-sm h-22 w-full">
              <img
                src={CalendarImg}
                alt="Calendar Image"
                className={`h-8 w-8 object-contain mb-1 ${darkMode ? "invert" : "invert-0"}`}
              />
              <p className="tracking-wide text-sm">Calendar</p>
            </button>
            <button className="flex flex-col items-center rounded-md cursor-pointer bg-purple-400 justify-center gap-0.5 shadow-sm h-22 w-full">
              <img
                src={HomeWImg}
                alt="Report Image"
                className={`h-8 w-8 object-contain mb-1 ${darkMode ? "invert" : "invert-0"}`}
              />
              <p className="tracking-wide text-sm">Exam Results</p>
            </button>
            <button className="flex flex-col items-center rounded-md cursor-pointer bg-amber-400 justify-center gap-0.5 shadow-sm h-22 w-full">
              <img
                src={ExamImg}
                alt="Attendance"
                className={`h-8 w-8 object-contain mb-1 ${darkMode ? "invert" : "invert-0"}`}
              />
              <p className="tracking-wide text-sm">Attendance</p>
            </button>
            <button className="flex flex-col items-center rounded-md cursor-pointer bg-sky-400 justify-center gap-0.5 shadow-sm h-22 w-full">
              <img
                src={FeeImg}
                alt="Fee image"
                className={`h-8 w-8 object-contain mb-1 ${darkMode ? "invert" : "invert-0"}`}
              />
              <p className="tracking-wide text-sm">Fees</p>
            </button>
            <button className="flex flex-col items-center rounded-md cursor-pointer bg-red-400 justify-center gap-0.5 shadow-sm h-22 w-full">
              <img
                src={Imgimg}
                alt="Homework Image"
                className={`h-8 w-8 object-contain mb-1 ${darkMode ? "invert" : "invert-0"}`}
              />
              <p className="tracking-wide text-sm">Home Works</p>
            </button>
            <button className="flex flex-col items-center rounded-md cursor-pointer bg-blue-400 justify-center gap-0.5 shadow-sm h-22 w-full">
              <img
                src={ReportImg}
                alt="Report Image"
                className={`h-8 w-8 object-contain mb-1 ${darkMode ? "invert" : "invert-0"}`}
              />
              <p className="tracking-wide text-sm">Reports</p>
            </button>
          </div>
        </div>
        {/* class routines section */}
        <div className="bg-[var(--bg-main)] text-[var(--text-secondary)] shadow-sm h-fit md:h-1/3 w-full rounded-md px-4 py-4">
          <div className="py-2 border-b-2 border-[var(--border-color)] flex justify-between mb-3">
            <h3 className="text-xl tracking-wide font-semibold">
              Class Routine
            </h3>
            <button className="h-9 w-30 flex items-center rounded-md justify-center gap-2 bg-[var(--btn-bg)] hover:bg-[var(--btn-hover)] cursor-pointer text-[var(--btn-text)]">
              <img
                src={AddImg}
                alt="Add Icon"
                className="h-5 w-5 object-contain invert"
              />
              Add New
            </button>
          </div>
          <div className="bg-[var(--bg-section)] shadow-md flex items-center gap-2 p-2 mb-3 rounded-md">
            <img
              src={TEacherImg1}
              alt="Teacher Image"
              className="h-12 w-12 object-contain rounded-sm"
            />
            <div className="flex flex-col gap-0.5 w-full">
              <p>October 12, 2025</p>
              <div className="rounded-full w-full h-1 bg-gray-500">
                <div className="rounded-full bg-green-500 h-1 w-3/4" />
              </div>
            </div>
          </div>
          <div className="bg-[var(--bg-section)] shadow-md flex items-center gap-2 p-2 mb-3 rounded-md">
            <img
              src={TEacherImg2}
              alt="Teacher Image"
              className="h-12 w-12 object-contain rounded-sm"
            />
            <div className="flex flex-col gap-0.5 w-full">
              <p>October 12, 2025</p>
              <div className="rounded-full w-full h-1.5 bg-gray-500">
                <div className="rounded-full bg-amber-500 h-1.5 w-2/3" />
              </div>
            </div>
          </div>
          <div className="bg-[var(--bg-section)] shadow-md rounded-md flex items-center gap-2 p-2 mb-3">
            <img
              src={TEacherImg3}
              alt="Tecaher Image"
              className="h-12 w-12 object-contain rounded-sm"
            />
            <div className="flex flex-col gap-0.5 w-full">
              <p>October 12, 2025</p>
              <div className="rounded-full w-full h-1.5 bg-gray-500">
                <div className="rounded-full bg-blue-500 h-1.5 w-2/4" />
              </div>
            </div>
          </div>
        </div>
        {/* performance section */}
        <div className="bg-[var(--bg-main)] shadow-sm h-fit md:h-1/3 w-full rounded-md px-4 py-4 text-[var(--text-secondary)]">
          <div className="py-2   border-b-2 border-[var(--border-color)] flex items-center justify-between">
            <h3 className="text-xl tracking-wide font-semibold">Performance</h3>
            <div className="relative">
              <button
                onClick={() => setDropdown1((prev) => !prev)}
                className="h-9 w-24 flex items-center justify-center gap-2 bg-[var(--btn-bg)] hover:bg-[var(--btn-hover)] text-[var(--btn-text)] cursor-pointer rounded-sm"
              >
                {classNum}{" "}
                <img
                  src={DownImg}
                  alt="Down Icon"
                  className="h-4 w-4 object-contain invert"
                />
              </button>
              {dropdown1 && (
                <ul className="absolute top-full left-0 mt-1 w-24 bg-[var(--bg-menu)] text-[var(--text-primary)] shadow-md h-fit">
                  <li
                    onClick={() => handleClassToggle("Class I")}
                    className="cursor-pointer py-2 px-4 hover:bg-[var(--hover-bg)]"
                  >
                    Class I
                  </li>
                  <li
                    onClick={() => handleClassToggle("Class II")}
                    className="cursor-pointer py-2 px-4 hover:bg-[var(--hover-bg)]"
                  >
                    Class II
                  </li>
                  <li
                    onClick={() => handleClassToggle("Class III")}
                    className="cursor-pointer py-2 px-4 hover:bg-[var(--hover-bg)]"
                  >
                    Class III
                  </li>
                  <li
                    onClick={() => handleClassToggle("Class IV")}
                    className="cursor-pointer py-2 px-4 hover:bg-[var(--hover-bg)]"
                  >
                    Class IV
                  </li>
                  <li
                    onClick={() => handleClassToggle("Class V")}
                    className="cursor-pointer py-2 px-4 hover:bg-[var(--hover-bg)]"
                  >
                    Class V
                  </li>
                </ul>
              )}
            </div>
          </div>
          <div className="h-60 w-full py-3">
            <PieChart chartData={data} radius={60} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default InformationSection;

function Carousel({ slides, img }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });

  return (
    <div className="relative mb-3">
      <div className={`overflow-hidden rounded-xl ${img} bg-center bg-no-repeat bg-cover`} ref={emblaRef}>
        <div className="flex">
          {slides.map((item, index) => (
            <div
            key={index}
            className="flex-[0_0_100%] w-full h-80 md:h-116 relative"
            >
            <div className="absolute inset-0 bg-black/40 z-10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center h-full text-white z-20">
                <p className="text-3xl">{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className=" z-99 absolute inset-0 h-full flex gap-6 items-end py-8 justify-center ">
        <button
          className="bg-gray-200 cursor-pointer h-10 w-10 flex items-center justify-center rounded-full"
          onClick={() => emblaApi?.scrollPrev()}
        >
          <img
            src={LeftArrowImg}
            alt="left arrow icon"
            className="h-5 w-5 object-contain"
          />
        </button>
        <button
          className="bg-gray-200 cursor-pointer h-10 w-10 flex items-center justify-center rounded-full"
          onClick={() => emblaApi?.scrollNext()}
        >
          <img
            src={RightArrowImg}
            alt="right arrow icon"
            className="h-5 w-5 object-contain"
          />
        </button>
      </div>
    </div>
  );
}
