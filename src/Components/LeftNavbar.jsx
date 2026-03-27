import React, { useState } from "react";
import BtnImg from "../../public/Icons/setting-lines.png";
import DashboardImg from "../../public/Icons/dashboard.png";
import StudentImg from "../../public/Icons/graduation.png";
import TeacherImg from "../../public/Icons/presentation.png";
import ParentImg from "../../public/Icons/staffs.png";
import ClassroomImg from "../../public/Icons/class.png";
import ExamImg from "../../public/Icons/exam.png";
import NoticeImg from "../../public/Icons/notice.png";
import AttendanceImg from "../../public/Icons/checked.png";
import FeeImg from "../../public/Icons/dollar.png";
import TransImg from "../../public/Icons/bus.png";
import LibraryImg from "../../public/Icons/book.png";
import HostelImg from "../../public/Icons/cloche.png";
import InvoiceImg from "../../public/Icons/invoice.png";
import ReportImg from "../../public/Icons/report.png";


function LeftNavbar({ setSideMenuWidth, side_width, top_height }) {
  const [showIcon, setShowIcon] = useState(true);

  const handleToggle = () => {
    setSideMenuWidth((prev) => !prev);
    setShowIcon((prev) => !prev);
  };

  return (
    <aside
      style={{
        width: side_width,
        top: 0,
        left: 0,
        height: "100vh",
        transition: "width 300ms cubic-bezier(.4,0,.2,1)",
      }}
      className="fixed z-30 bg-gray-50 shadow-sm h-screen shrink-0 overflow-y-scroll hidden md:block"
      data-lenis-prevent
    >
      <div
        style={{ height: top_height }}
        className=" w-full flex items-center justify-between px-4"
      >
        <h2 className={`${showIcon ? "block" : "hidden"}`}>Admin Dashboard</h2>
        <button className="cursor-pointer" onClick={handleToggle}>
          <img
            src={BtnImg}
            alt="Button Icon"
            className="h-6 w-6 object-contain"
          />
        </button>
      </div>
      <div className="flex flex-col w-full">
        <div className="px-4">
           <div className="flex flex-col justify-center py-2 gap-1 ">
            <p className={`${showIcon ? "block" : "hidden"} text-lg tracking-wide`}>Main</p>
            <div className="h-0.5 w-full rounded-full bg-black" />
          </div>
          <Button img={DashboardImg} showIcon={showIcon}>
            Admin Dashboard
          </Button>
          <Button img={StudentImg} showIcon={showIcon}>
            Students
          </Button>
          <Button img={TeacherImg} showIcon={showIcon}>
            Tachers
          </Button>
          <Button img={ParentImg} showIcon={showIcon}>
            Parents
          </Button>
        </div>
        <div className="px-4">
          <div className="flex flex-col justify-center py-2 gap-1 ">
            <p className={`${showIcon ? "block" : "hidden"} text-lg tracking-wide`}>Academic</p>
            <div className="h-0.5 w-full rounded-full bg-black" />
          </div>{" "}
          <Button img={ClassroomImg} showIcon={showIcon}>
            Classes
          </Button>
          <Button img={ExamImg} showIcon={showIcon}>
            Examination
          </Button>
          <Button img={NoticeImg} showIcon={showIcon}>
            Notice
          </Button>
          <Button img={AttendanceImg} showIcon={showIcon}>
            Attendance
          </Button>
        </div>
        <div className="px-4">
         <div className="flex flex-col justify-center py-2 gap-1 ">
            <p className={`${showIcon ? "block" : "hidden"} text-lg tracking-wide`}>Management</p>
            <div className="h-0.5 w-full rounded-full bg-black" />
          </div>
          <Button img={FeeImg} showIcon={showIcon}>
            Fee Collection
          </Button>
          <Button img={LibraryImg} showIcon={showIcon}>
            Library
          </Button>
          <Button img={TransImg} showIcon={showIcon}>
            Transportation
          </Button>
          <Button img={HostelImg} showIcon={showIcon}>
            Hostel
          </Button>
        </div>
        <div className="px-4">
         <div className="flex flex-col justify-center py-2 gap-1 ">
            <p className={`${showIcon ? "block" : "hidden"} text-lg tracking-wide`}>Finance</p>
            <div className="h-0.5 w-full rounded-full bg-black" />
          </div>
          <Button img={InvoiceImg} showIcon={showIcon}>
            Invoice
          </Button>
          <Button img={ReportImg} showIcon={showIcon}>
            Reports
          </Button>
        </div>
      </div>
    </aside>
  );
}

export default LeftNavbar;

function Button({ img, showIcon, children }) {
  return (
    <div className="flex items-center justify-between gap-2 py-2 cursor-pointer hover:bg-gray-100">
      <div className="flex gap-2 items-center">
        <img src={img} alt="Teacher Icon" className="h-6 w-6 object-contain" />
        <span className={`${showIcon ? "block" : "hidden"}`}>{children}</span>
      </div>
    </div>
  );
}
